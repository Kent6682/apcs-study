// P = {seed, n, shape, maxc, shuffle}
// shape: 0 random tree, 1 line (i joined to i + 1), 2 star, 3 long and thin,
//        4 complete binary tree, 5 caterpillar (a spine with one leaf per spine city)
// shuffle = 1 renumbers the cities at random and shuffles the roads.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  long long n = P[1], shape = P[2], maxc = P[3], shuf = P[4];

  int* lab = new int[n + 1];     // new number of each city
  int* cost = new int[n + 1];    // cost by new number
  int* eu = new int[n + 1];
  int* ev = new int[n + 1];
  for (long long i = 1; i <= n; i++) lab[i] = (int)i;
  if (shuf) {
    for (long long i = n; i > 1; i--) {
      long long j = 1 + (long long)(rnd() % (unsigned long long)i);
      int t = lab[i]; lab[i] = lab[j]; lab[j] = t;
    }
  }
  for (long long i = 1; i <= n; i++) cost[lab[i]] = (int)(rnd() % (unsigned long long)maxc) + 1;

  long long half = (n + 1) / 2, m = 0;
  for (long long i = 2; i <= n; i++) {
    long long p;
    if (shape == 1) p = i - 1;
    else if (shape == 2) p = 1;
    else if (shape == 3) { p = i - 1 - (long long)(rnd() % 3); if (p < 1) p = 1; }
    else if (shape == 4) p = i / 2;
    else if (shape == 5) p = (i <= half) ? i - 1 : i - half;
    else p = 1 + (long long)(rnd() % (unsigned long long)(i - 1));
    eu[m] = lab[p]; ev[m] = lab[i]; m++;
  }
  if (shuf) {
    for (long long i = m - 1; i > 0; i--) {
      long long j = (long long)(rnd() % (unsigned long long)(i + 1));
      int t = eu[i]; eu[i] = eu[j]; eu[j] = t;
      t = ev[i]; ev[i] = ev[j]; ev[j] = t;
    }
    for (long long i = 0; i < m; i++) if (rnd() & 1) { int t = eu[i]; eu[i] = ev[i]; ev[i] = t; }
  }

  out += std::to_string(n) + "\n";
  for (long long i = 1; i <= n; i++) { out += std::to_string(cost[i]); out += (i < n ? ' ' : '\n'); }
  for (long long i = 0; i < m; i++) { out += std::to_string(eu[i]); out += ' '; out += std::to_string(ev[i]); out += '\n'; }
  delete[] lab; delete[] cost; delete[] eu; delete[] ev;
}
