// P = {seed, n, m, shape, maxBox, maxGood, shuffle}
// Box weights at random in [0, maxBox], goods at random in [1, maxGood].
// shape 0: switch p leads to 2p and 2p + 1 (subtasks 1 and 2); lines in order.
// shape 1: a random tree: again and again a random free outlet gets a new switch.
// shape 2: a long spine to the left: every new switch hangs on the left outlet of
//          the one before, so a box hangs on every right outlet.
// shape 3: a long spine to the right.
// shape 4: a spine that goes left and right in turn.
// shape 5: a spine that goes left or right at random.
// shuffle 1: the switches (except 1) and the boxes get their numbers at random, and
//            the lines come in a random order. shuffle 0: numbered in the order they
//            were made, lines in the order of p.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], shape = P[3], maxBox = P[4], maxGood = P[5], shuffle = P[6];
  out.reserve((size_t)(n * 32 + m * 11 + 64));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(pick(0, maxBox)); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < m; i++) { out += std::to_string(pick(1, maxGood)); out += (i + 1 < m ? ' ' : '\n'); }
  if (shape == 0) {
    for (long long p = 1; p < n; p++) out += std::to_string(p) + " " + std::to_string(2 * p) + " " + std::to_string(2 * p + 1) + "\n";
    return;
  }
  long long inner = n - 1;                    // switches, made in the order 0, 1, ...
  long long* kid = new long long[2 * inner];  // kid[2v], kid[2v + 1]: -1 while the outlet is free
  long long* slotNode = new long long[n];     // the free outlets
  long long* slotSide = new long long[n];
  kid[0] = kid[1] = -1;
  slotNode[0] = 0; slotSide[0] = 0;
  slotNode[1] = 0; slotSide[1] = 1;
  long long slots = 2, lastLeft = 0, lastRight = 1;
  for (long long v = 1; v < inner; v++) {
    long long j;
    if (shape == 1) j = pick(0, slots - 1);
    else if (shape == 2) j = lastLeft;
    else if (shape == 3) j = lastRight;
    else if (shape == 4) j = (v % 2 == 1) ? lastLeft : lastRight;
    else j = pick(0, 1) ? lastLeft : lastRight;
    kid[2 * slotNode[j] + slotSide[j]] = v;
    kid[2 * v] = kid[2 * v + 1] = -1;
    slotNode[j] = v; slotSide[j] = 0; lastLeft = j;
    slotNode[slots] = v; slotSide[slots] = 1; lastRight = slots;
    slots++;
  }
  // numbers: switch 0 is number 1; the others 2 .. n - 1; boxes n .. 2n - 1
  long long* name = new long long[inner];
  long long* order = new long long[inner];
  for (long long v = 0; v < inner; v++) { name[v] = v + 1; order[v] = v; }
  long long* boxName = new long long[n];
  for (long long i = 0; i < n; i++) boxName[i] = n + i;
  if (shuffle) {
    for (long long v = inner - 1; v >= 2; v--) { long long o = pick(1, v); long long t = name[v]; name[v] = name[o]; name[o] = t; }
    for (long long v = inner - 1; v >= 1; v--) { long long o = pick(0, v); long long t = order[v]; order[v] = order[o]; order[o] = t; }
    for (long long i = n - 1; i >= 1; i--) { long long o = pick(0, i); long long t = boxName[i]; boxName[i] = boxName[o]; boxName[o] = t; }
  }
  // the free outlets that are left get the boxes
  for (long long i = 0; i < slots; i++) kid[2 * slotNode[i] + slotSide[i]] = -2 - boxName[i];
  for (long long k = 0; k < inner; k++) {
    long long v = order[k];
    long long a = kid[2 * v], b = kid[2 * v + 1];
    long long left = (a <= -2) ? -2 - a : name[a];
    long long right = (b <= -2) ? -2 - b : name[b];
    out += std::to_string(name[v]) + " " + std::to_string(left) + " " + std::to_string(right) + "\n";
  }
  delete[] kid; delete[] slotNode; delete[] slotSide; delete[] name; delete[] order; delete[] boxName;
}
