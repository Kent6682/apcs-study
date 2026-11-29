// P = {seed, n, mode, maxKids, shuffle}
// Builds a tree on the nodes 0 .. n - 1 (node 0 is the ancestor) by giving every
// node i >= 1 a parent with a smaller index, then gives the members their numbers.
// mode 0: a random parent among the earlier nodes with fewer than maxKids children.
// mode 1: a path: the parent of i is i - 1.
// mode 2: a star: everybody is a child of the ancestor.
// mode 3: a path with one more child on every node of it.
// mode 4: the parent of i is (i - 1) / maxKids: a full tree.
// mode 5: a broom: a path of half the members, the rest are children of its last node.
// mode 6: two long arms on the ancestor: the parent of i is i - 2.
// mode 7: a short path of n / 10 members below the ancestor, then two long arms below its
//         last member: the longest way does not pass the ancestor.
// shuffle 1: the members get random numbers and the lines come in a random order;
//            shuffle 0: member i has number i, lines in the order of the children.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], maxKids = P[3], shuffle = P[4];
  long long* parent = new long long[n];
  long long* kids = new long long[n];
  for (long long i = 0; i < n; i++) kids[i] = 0;
  long long firstFree = 0;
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
    else if (mode == 6) p = (i <= 2) ? 0 : i - 2;
    else {
      long long t = (n / 10 > 1) ? n / 10 : 1;
      p = (i <= t) ? i - 1 : (i - t <= 2) ? t : i - 2;
    }
    parent[i] = p;
    kids[p]++;
  }
  long long* name = new long long[n];
  long long* order = new long long[n];
  for (long long i = 0; i < n; i++) { name[i] = i; order[i] = i; }
  if (shuffle) {
    for (long long i = n - 1; i >= 1; i--) { long long o = pick(0, i); long long t = name[i]; name[i] = name[o]; name[o] = t; }
    for (long long i = n - 1; i >= 2; i--) { long long o = pick(1, i); long long t = order[i]; order[i] = order[o]; order[o] = t; }
  }
  out.reserve((size_t)(n * 14 + 16));
  out += std::to_string(n) + "\n";
  for (long long k = 1; k < n; k++) {
    long long v = order[k];
    out += std::to_string(name[parent[v]]) + " " + std::to_string(name[v]) + "\n";
  }
  delete[] parent; delete[] kids; delete[] name; delete[] order;
}
