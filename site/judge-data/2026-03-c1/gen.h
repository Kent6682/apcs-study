// P = {seed, n, m, wmax, mode}
// mode 0: random ranges. mode 1: every range covers almost the whole sequence,
// so adding the numbers one by one for each query is far too slow.
// mode 2: short ranges (at most 20 numbers).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], wmax = P[3], mode = P[4];
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < n; i++) {
    out += std::to_string(pick(1, wmax));
    out += (i + 1 < n ? ' ' : '\n');
  }
  for (long long q = 0; q < m; q++) {
    long long l, r;
    if (mode == 1) {
      l = pick(1, n < 50 ? 1 : 50);
      r = pick(n < 50 ? n : n - 49, n);
    } else if (mode == 2) {
      l = pick(1, n);
      r = l + pick(0, 19);
      if (r > n) r = n;
    } else {
      l = pick(1, n);
      r = pick(1, n);
      if (l > r) { long long t = l; l = r; r = t; }
    }
    long long a = pick(1, 10), b = pick(1, 10);
    if (a > b) { long long t = a; a = b; b = t; }
    out += std::to_string(l) + " " + std::to_string(r) + " " + std::to_string(a) + " " + std::to_string(b) + "\n";
  }
}
