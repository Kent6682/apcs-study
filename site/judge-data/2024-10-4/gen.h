// P = {seed, n, m, p, mode, stations}
// Routes join "stations": `stations` sorted points from 0 to m (0 and m included).
// mode 0: a route goes from a station to one of the next 20 stations.
// mode 1: a route joins any two stations.
// mode 2: every route goes straight from 0 to m.
// mode 3: a chain, route i from station i - 1 to station i (stations = n + 1).
// mode 4: every route starts at 0 or ends at m.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], p = P[3], mode = P[4], K = P[5];
  if (K > m + 1) K = m + 1;
  if (K < 2) K = 2;
  // K distinct sorted points: spread them evenly and jitter inside each slot
  long long* st = new long long[K];
  for (long long i = 0; i < K; i++) {
    long long lo = m * i / (K - 1), hi = (i + 1 < K) ? m * (i + 1) / (K - 1) - 1 : m;
    if (hi < lo) hi = lo;
    st[i] = (i == 0) ? 0 : (i == K - 1 ? m : pick(lo, hi));
  }
  long long* a = new long long[n];
  long long* b = new long long[n];
  for (long long i = 0; i < n; i++) {
    long long x, y;
    if (mode == 2) { x = 0; y = K - 1; }
    else if (mode == 3) { x = i % (K - 1); y = x + 1; }
    else if (mode == 4) { if (pick(0, 1)) { x = 0; y = pick(1, K - 1); } else { y = K - 1; x = pick(0, K - 2); } }
    else if (mode == 1) { x = pick(0, K - 2); y = pick(x + 1, K - 1); }
    else { x = pick(0, K - 2); y = x + pick(1, 20); if (y > K - 1) y = K - 1; }
    a[i] = st[x]; b[i] = st[y];
  }
  out += std::to_string(n) + " " + std::to_string(m) + " " + std::to_string(p) + "\n";
  for (long long i = 0; i < n; i++) { out += std::to_string(a[i]); out += (i + 1 < n ? ' ' : '\n'); }
  for (long long i = 0; i < n; i++) { out += std::to_string(b[i]); out += (i + 1 < n ? ' ' : '\n'); }
  delete[] st; delete[] a; delete[] b;
}
