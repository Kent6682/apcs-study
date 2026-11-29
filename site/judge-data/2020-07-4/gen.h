// P = {seed, n, m, shape, changePermille, unknownPermille, renumber}
// A random family tree of n viruses with sequences of length m.
// shape 0: the source of a virus is any earlier one; 1: the one just before (a chain);
//       2: the first one (a star); 3: one of the last five.
// changePermille: how often a letter is drawn afresh instead of copied from the source.
// unknownPermille: how often a letter is hidden behind @.
// renumber 1: the viruses get random numbers and the lines come in random order;
// renumber 0: every source has a smaller number than its descendant.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], shape = P[3], changePm = P[4], unknownPm = P[5], renumber = P[6];
  const char* letters = "AUCG";
  int* parent = new int[n + 1];
  char* seq = new char[(n + 1) * m];
  int* name = new int[n + 1];
  int* order = new int[n + 1];

  parent[1] = 1;
  for (long long j = 0; j < m; j++) seq[1 * m + j] = letters[pick(0, 3)];
  for (long long v = 2; v <= n; v++) {
    long long p;
    if (shape == 1) p = v - 1;
    else if (shape == 2) p = 1;
    else if (shape == 3) p = pick(v - 5 > 1 ? v - 5 : 1, v - 1);
    else p = pick(1, v - 1);
    parent[v] = (int)p;
    for (long long j = 0; j < m; j++) seq[v * m + j] = (pick(0, 999) < changePm) ? letters[pick(0, 3)] : seq[p * m + j];
  }
  for (long long v = 1; v <= n; v++) { name[v] = (int)v; order[v] = (int)v; }
  if (renumber) {
    for (long long v = n; v > 1; v--) { long long j = pick(1, v); int t = name[v]; name[v] = name[j]; name[j] = t; }
    for (long long v = n; v > 1; v--) { long long j = pick(1, v); int t = order[v]; order[v] = order[j]; order[j] = t; }
  }

  out.reserve((size_t)(n * (m + 14) + 32));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long q = 1; q <= n; q++) {
    long long v = order[q];
    out += std::to_string(name[v]); out += ' ';
    out += std::to_string(name[parent[v]]); out += ' ';
    for (long long j = 0; j < m; j++) out += (pick(0, 999) < unknownPm) ? '@' : seq[v * m + j];
    out += '\n';
  }
  delete[] parent; delete[] seq; delete[] name; delete[] order;
}
