// P = {seed, p, q, rWanted, deepPermille}
// Builds a circuit gate by gate. Each gate takes its inputs from components made
// before it, so there can be no loop. A component whose signal is not used yet
// is preferred as an input; whatever is still unused at the end feeds an output
// port, so every signal goes somewhere. No signal feeds more than 20 components
// and no gate is more than 100 gates deep.
// deepPermille: how often (per thousand) a gate takes the gate just before it as
// an input, which makes long chains.
// The gates are renumbered at random at the end: a gate may well take its input
// from a gate with a larger number.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long p = P[1], q = P[2], rWanted = P[3], deep = P[4];
  long long gates = p + q;
  int* deg = new int[gates + 2];
  int* depth = new int[gates + 2];
  int* kind = new int[gates + 2];
  int* unused = new int[gates + 2];      // components whose signal goes nowhere yet
  int* where = new int[gates + 2];       // position inside `unused`, or -1
  long long unusedCount = 0;
  long long maxWires = 2 * q + 1000 + 20;
  int* wa = new int[maxWires];
  int* wb = new int[maxWires];
  long long wires = 0;

  auto addUnused = [&](int v) { where[v] = (int)unusedCount; unused[unusedCount++] = v; };
  auto useIt = [&](int v) {
    if (where[v] >= 0) { int last = unused[unusedCount - 1]; unused[where[v]] = last; where[last] = where[v]; unusedCount--; where[v] = -1; }
    deg[v]++;
  };
  for (long long v = 1; v <= gates; v++) { deg[v] = 0; depth[v] = 0; kind[v] = 0; where[v] = -1; }
  for (long long v = 1; v <= p; v++) addUnused((int)v);

  for (long long g = p + 1; g <= gates; g++) {
    kind[g] = (int)pick(1, 4);
    int need = kind[g] == 4 ? 1 : 2;
    int first = 0, deepest = 0;
    for (int t = 0; t < need; t++) {
      int src = 0;
      for (int attempt = 0; attempt < 60 && src == 0; attempt++) {
        int cand;
        if (unusedCount > 0 && (unusedCount > 400 || pick(0, 9) < 7) && attempt < 20) cand = unused[pick(0, unusedCount - 1)];
        else if (g - 1 > p && pick(0, 999) < deep && attempt < 5) cand = (int)(g - 1);
        else if (attempt < 40) cand = (int)pick(1, g - 1);
        else cand = (int)pick(1, p);
        if (cand == first || deg[cand] >= 20 || depth[cand] >= 100) continue;
        src = cand;
      }
      if (src == 0) {   // extremely unlikely: fall back to any input port that still has room
        for (long long v = 1; v <= p && src == 0; v++) if ((int)v != first && deg[v] < 20) src = (int)v;
      }
      if (src == 0) { need = t; break; }
      useIt(src);
      wa[wires] = src; wb[wires] = (int)g; wires++;
      if (depth[src] > deepest) deepest = depth[src];
      if (t == 0) first = src;
    }
    if (need == 1 && kind[g] != 4) kind[g] = 4;   // only one input could be found: make it a NOT gate
    depth[g] = deepest + 1;
    addUnused((int)g);
  }

  // output ports: first one for every unused signal, then random ones up to rWanted
  long long r = 0;
  long long firstOut = gates + 1;
  while (unusedCount > 0 && r < 1000) { int v = unused[unusedCount - 1]; useIt(v); wa[wires] = v; wb[wires] = (int)(firstOut + r); wires++; r++; }
  while (r < rWanted && r < 1000) {
    int v = (int)pick(1, gates);
    if (deg[v] >= 20) continue;
    deg[v]++;
    wa[wires] = v; wb[wires] = (int)(firstOut + r); wires++; r++;
  }

  // shuffle the wires so they do not come in building order
  for (long long i = wires - 1; i > 0; i--) {
    long long j = pick(0, i);
    int t = wa[i]; wa[i] = wa[j]; wa[j] = t;
    t = wb[i]; wb[i] = wb[j]; wb[j] = t;
  }

  // renumber the gates at random, so the numbers say nothing about the order of evaluation
  int* newId = new int[gates + 2];
  int* newKind = new int[gates + 2];
  for (long long v = 1; v <= gates; v++) newId[v] = (int)v;
  for (long long i = gates; i > p + 1; i--) { long long j = pick(p + 1, i); int t = newId[i]; newId[i] = newId[j]; newId[j] = t; }
  for (long long g = p + 1; g <= gates; g++) newKind[newId[g]] = kind[g];
  for (long long g = p + 1; g <= gates; g++) kind[g] = newKind[g];
  for (long long i = 0; i < wires; i++) { wa[i] = newId[wa[i]]; if (wb[i] <= gates) wb[i] = newId[wb[i]]; }
  delete[] newId; delete[] newKind;

  out += std::to_string(p) + " " + std::to_string(q) + " " + std::to_string(r) + " " + std::to_string(wires) + "\n";
  for (long long v = 1; v <= p; v++) { out += (pick(0, 1) ? '1' : '0'); out += (v < p ? ' ' : '\n'); }
  for (long long g = p + 1; g <= gates; g++) { out += std::to_string(kind[g]); out += (g < gates ? ' ' : '\n'); }
  for (long long i = 0; i < wires; i++) { out += std::to_string(wa[i]); out += ' '; out += std::to_string(wb[i]); out += '\n'; }
  delete[] deg; delete[] depth; delete[] kind; delete[] unused; delete[] where; delete[] wa; delete[] wb;
}
