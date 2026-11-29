// P = {seed, n, mode, maxKids, shuffle}
// Builds a tree on the nodes 0 .. n - 1 (node 0 is the root) by giving every node
// i >= 1 a parent with a smaller index, then numbers the nodes.
// mode 0: a random parent among the earlier nodes that have fewer than maxKids children
//         (tried a few times, then the first free one after the last full prefix).
// mode 1: a path: the parent of i is i - 1 (the sum of the heights is n(n-1)/2).
// mode 2: a star: everybody hangs on the root (needs maxKids >= n - 1).
// mode 3: a path with a leaf on every node: odd nodes continue the path, even ones are leaves.
// mode 4: the parent of i is (i - 1) / maxKids: a full tree.
// mode 5: a broom: a path of half the nodes, the rest hang on its last node
//         (maxKids is ignored).
// mode 6: a path of nine tenths of the nodes; every other node hangs on a random node
//         of the path that has fewer than maxKids children (the sum of the heights is
//         about 4 * 10^9 for n = 100000).
// mode 7: a path with maxKids - 1 leaves on each of its nodes: the nodes 0, K, 2K, ...
//         (K = maxKids) form the path, the others are leaves of the path node before them.
// shuffle 1: the nodes get random numbers and the children are listed in a random
//            order; shuffle 0: node i gets number i + 1.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], maxKids = P[3], shuffle = P[4];
  long long* parent = new long long[n];
  long long* kids = new long long[n];
  for (long long i = 0; i < n; i++) kids[i] = 0;
  long long firstFree = 0;                 // every node before it is full
  parent[0] = -1;
  for (long long i = 1; i < n; i++) {
    long long p;
    if (mode == 0) {
      p = -1;
      for (int tries = 0; tries < 8 && p < 0; tries++) { long long c = pick(firstFree, i - 1); if (kids[c] < maxKids) p = c; }
      if (p < 0) { while (kids[firstFree] >= maxKids) firstFree++; p = firstFree; }
    } else if (mode == 1) p = i - 1;
    else if (mode == 2) p = 0;
    else if (mode == 3) p = (i % 2 == 1) ? ((i >= 2) ? i - 2 : 0) : i - 1;
    else if (mode == 4) p = (i - 1) / maxKids;
    else if (mode == 5) p = (i < n / 2) ? i - 1 : n / 2 - 1;
    else if (mode == 6) {
      long long len = n - n / 10;
      if (i < len) p = i - 1;
      else {
        p = -1;
        for (int tries = 0; tries < 20 && p < 0; tries++) { long long c = pick(0, len - 1); if (kids[c] < maxKids) p = c; }
        for (long long c = 0; p < 0; c++) if (kids[c] < maxKids) p = c;
      }
    } else p = (i % maxKids == 0) ? i - maxKids : (i / maxKids) * maxKids;
    parent[i] = p;
    kids[p]++;
  }
  // numbers
  long long* name = new long long[n];
  for (long long i = 0; i < n; i++) name[i] = i + 1;
  if (shuffle) for (long long i = n - 1; i >= 1; i--) { long long o = pick(0, i); long long t = name[i]; name[i] = name[o]; name[o] = t; }
  // the lists of children, by the number of the parent
  long long* start = new long long[n + 2];
  for (long long i = 0; i <= n + 1; i++) start[i] = 0;
  for (long long i = 1; i < n; i++) start[name[parent[i]] + 1]++;
  for (long long i = 1; i <= n + 1; i++) start[i] += start[i - 1];
  long long* list = new long long[n];
  long long* fill = new long long[n + 2];
  for (long long i = 0; i <= n + 1; i++) fill[i] = start[i];
  for (long long i = 1; i < n; i++) list[fill[name[parent[i]]]++] = name[i];
  out.reserve((size_t)(n * 9 + 32));
  out += std::to_string(n) + "\n";
  for (long long v = 1; v <= n; v++) {
    long long from = start[v], to = start[v + 1];
    if (shuffle) for (long long i = to - 1; i > from; i--) { long long o = pick(from, i); long long t = list[i]; list[i] = list[o]; list[o] = t; }
    out += std::to_string(to - from);
    for (long long i = from; i < to; i++) { out += ' '; out += std::to_string(list[i]); }
    out += '\n';
  }
  delete[] parent; delete[] kids; delete[] name; delete[] start; delete[] list; delete[] fill;
}
