// P = {seed, n, mode, g}
// mode 0: gaps at random in [1, g], heights at random in [1, 2g]; the right edge is
//         a little behind the last tree.
// mode 1: a chain that comes down from the right: trees g apart, heights in (g, 2g].
//         Only the last tree can fall at first (to the right); each tree can fall
//         to the right once the tree after it is gone.
// mode 2: a chain that comes down from the left: only the first tree can fall at
//         first (to the left), then the second, and so on.
// mode 3: the left half is a chain from the left, the right half a chain from the
//         right.
// mode 4: stretches of chains (from the left, from the right) and of random trees,
//         with a tree of height 10^9 between two stretches. Those never fall.
// mode 5: gaps in [1, g], every tree about 10^9 high: nothing can be cut.
// mode 6: gaps in [g, 2g], heights in [1, g]: every tree can fall to the left at once.
// mode 7: trees that can only fall to the right: they stand in the left half of the
//         field (g apart) and each is taller than its distance from the left edge.
//         A tree is free only when about as many trees to its right are gone as
//         there are to its left: they have to come down from the right.
// mode 8: the mirror image: trees in the right half that can only fall to the left.
// mode 9: the left half of the trees as in mode 7, the right half as in mode 8.
// mode 10: trees g apart from x = g on, the right edge g behind the last tree; most trees are
//          exactly g tall, so they fall right onto the next tree's position or onto the
//          edge (touching counts as free). The others are taller (in (g, 2g]).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], g = P[3];
  long long* c = new long long[n];
  long long* h = new long long[n];
  long long L = 0;
  if (mode == 0 || mode == 5 || mode == 6) {
    long long at = 0;
    for (long long i = 0; i < n; i++) {
      at += (mode == 6) ? pick(g, 2 * g) : pick(1, g);
      c[i] = at;
      h[i] = (mode == 0) ? pick(1, 2 * g) : (mode == 5) ? 1000000000LL - pick(0, 1000) : pick(1, g);
    }
    L = at + pick(0, g);
  } else if (mode == 1) {
    for (long long i = 0; i < n; i++) { c[i] = (i + 1) * g; h[i] = pick(g + 1, 2 * g); }
    L = c[n - 1] + 2 * g;
  } else if (mode == 2) {
    for (long long i = 0; i < n; i++) { c[i] = (i + 2) * g; h[i] = pick(g + 1, 2 * g); }
    L = c[n - 1] + g;
  } else if (mode == 3) {
    for (long long i = 0; i < n; i++) { c[i] = (i + 2) * g; h[i] = pick(g + 1, 2 * g); }
    L = c[n - 1] + 2 * g;
  } else if (mode == 10) {
    for (long long i = 0; i < n; i++) { c[i] = (i + 1) * g; h[i] = (pick(1, 10) <= 7) ? g : pick(g + 1, 2 * g); }
    L = (n + 1) * g;
  } else if (mode == 7 || mode == 8 || mode == 9) {
    long long m = (mode == 9) ? n / 2 : n;          // trees of each kind
    long long rest = n - m;                         // the other kind (mode 9 only)
    long long span = (mode == 9) ? (m > rest ? m : rest) : m;
    L = (mode == 9) ? 4 * span * g + 4 * g : 2 * span * g + 2 * g;
    if (mode == 7 || mode == 9) for (long long i = 0; i < m; i++) { c[i] = (i + 1) * g; h[i] = c[i] + pick(1, g); }
    if (mode == 8) for (long long i = 0; i < m; i++) { c[i] = L - (m - i) * g; h[i] = (L - c[i]) + pick(1, g); }
    if (mode == 9) for (long long j = 0; j < rest; j++) { c[m + j] = L - (rest - j) * g; h[m + j] = (L - c[m + j]) + pick(1, g); }
  } else {
    long long placed = 0, edge = 0;          // edge: where the wall on the left of the next stretch is
    while (placed < n) {
      long long len = pick(1, 2000);
      if (len > n - placed) len = n - placed;
      long long kind = pick(0, 2);
      long long at = edge;
      for (long long i = 0; i < len; i++) {
        if (kind == 0) { at += g; h[placed] = pick(g + 1, 2 * g); }                       // chain from the right
        else if (kind == 1) { at += (i == 0) ? 2 * g : g; h[placed] = pick(g + 1, 2 * g); }   // chain from the left
        else { at += pick(1, g); h[placed] = pick(1, 2 * g); }
        c[placed++] = at;
      }
      edge = at + ((kind == 0) ? 2 * g : (kind == 1) ? g : pick(1, g));
      if (placed < n) { c[placed] = edge; h[placed] = 1000000000LL; placed++; }
    }
    L = edge;
    if (L < c[n - 1]) L = c[n - 1];
  }
  out.reserve((size_t)(n * 22 + 32));
  out += std::to_string(n) + " " + std::to_string(L) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(c[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < n; i++) { out += std::to_string(h[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] c;
  delete[] h;
}
