// P = {seed, n, m, p, k, wrong, kind}
// Everybody is secretly put in group 0 or 1. The m pairs that are left, and every
// pair of an honest investigator, join one person of each group, so they can
// never clash. `wrong` investigators (1 to 3, at random places) get a clash built
// into their first pairs:
// kind 0: one pair of two people the list already proves to be in the same group
//         (the two far ends of two list pairs that share a person);
// kind 1: (a, u) and (u, b) where (a, b) is a pair of the list and u is somebody
//         from another part of the list if possible: a and b would be together;
// kind 2: (u, v), (v, w), (w, u) with u, v, w in three unconnected parts: a
//         triangle, which needs no pair of the list at all;
// kind 3: one of the three at random for each wrong investigator.
// A kind that cannot be built (k too small, no such people) falls back to the next.
// Nobody is named more than 150 times as long as 2m + 2pk is well below 140n.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], p = P[3], k = P[4], wrong = P[5], kind = P[6];

  int* inA = new int[n]; int* inB = new int[n];
  int* count = new int[n];
  int* parent = new int[n];
  long long na = 0, nb = 0;
  for (long long i = 0; i < n; i++) {
    count[i] = 0; parent[i] = (int)i;
    int g = (i == 0) ? 0 : (i == 1) ? 1 : (int)pick(0, 1);
    if (g == 0) inA[na++] = (int)i; else inB[nb++] = (int)i;
  }
  auto find = [&](int x) { while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  auto member = [&](int g) {
    int x = 0;
    for (int attempt = 0; attempt < 30; attempt++) {
      x = g == 0 ? inA[pick(0, na - 1)] : inB[pick(0, nb - 1)];
      if (count[x] < 140) break;
    }
    count[x]++;
    return x;
  };
  auto cross = [&](int& x, int& y) { x = member(0); y = member(1); if (pick(0, 1)) { int t = x; x = y; y = t; } };

  int* ea = new int[m]; int* eb = new int[m];
  out.reserve((size_t)((2 * m + 2 * p * k) * 7 + 64));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < m; i++) {
    cross(ea[i], eb[i]);
    parent[find(ea[i])] = find(eb[i]);
    out += std::to_string(ea[i]); out += ' '; out += std::to_string(eb[i]); out += (i + 1 < m ? ' ' : '\n');
  }

  char* bad = new char[p + 1];
  for (long long q = 0; q <= p; q++) bad[q] = 0;
  for (long long placed = 0; placed < wrong && placed < p;) { long long q = pick(1, p); if (!bad[q]) { bad[q] = 1; placed++; } }

  out += std::to_string(p) + " " + std::to_string(k) + "\n";
  for (long long q = 1; q <= p; q++) {
    int xs[20], ys[20];
    for (long long j = 0; j < k; j++) cross(xs[j], ys[j]);
    if (bad[q]) {
      long long want = kind == 3 ? pick(0, 2) : kind;
      bool done = false;
      if (want == 2 && k >= 3) {
        for (int attempt = 0; attempt < 300 && !done; attempt++) {
          int u = (int)pick(0, n - 1), v = (int)pick(0, n - 1), w = (int)pick(0, n - 1);
          int fu = find(u), fv = find(v), fw = find(w);
          if (fu == fv || fv == fw || fu == fw) continue;
          xs[0] = u; ys[0] = v; xs[1] = v; ys[1] = w; xs[2] = w; ys[2] = u;
          done = true;
        }
      }
      if (!done && want >= 1 && k >= 2 && n >= 3) {
        long long e = pick(0, m - 1);
        int a = ea[e], b = eb[e], u = -1;
        for (int attempt = 0; attempt < 300; attempt++) {
          int c = (int)pick(0, n - 1);
          if (c == a || c == b) continue;
          u = c;
          if (find(c) != find(a)) break;   // somebody from another part is the better choice
        }
        if (u >= 0) { xs[0] = a; ys[0] = u; xs[1] = u; ys[1] = b; done = true; }
      }
      for (int round = 0; round < 20 && !done; round++) {   // another pair of the list if this one stands alone
        long long e = pick(0, m - 1), start = pick(0, m - 1);
        int a = ea[e], b = eb[e];
        for (long long step = 0; step < m && !done; step++) {
          long long f = (start + step) % m;
          int c = -1, other = -1;
          if (ea[f] == b && eb[f] != a) { c = eb[f]; other = a; }
          else if (eb[f] == b && ea[f] != a) { c = ea[f]; other = a; }
          else if (ea[f] == a && eb[f] != b) { c = eb[f]; other = b; }
          else if (eb[f] == a && ea[f] != b) { c = ea[f]; other = b; }
          if (c >= 0) { xs[0] = other; ys[0] = c; done = true; }
        }
      }
      if (!done && k >= 2 && n >= 3) {   // last resort: kind 1 with anybody
        int a = ea[0], b = eb[0], u = 0;
        while (u == a || u == b) u++;
        xs[0] = a; ys[0] = u; xs[1] = u; ys[1] = b;
      }
    }
    for (long long j = 0; j < k; j++) {
      out += std::to_string(xs[j]); out += ' '; out += std::to_string(ys[j]); out += (j + 1 < k ? ' ' : '\n');
    }
  }
  delete[] inA; delete[] inB; delete[] count; delete[] parent; delete[] ea; delete[] eb; delete[] bad;
}
