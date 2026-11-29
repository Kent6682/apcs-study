// P = {seed, n, m, tmax, mode}
// mode 0: random shows. mode 1: every show covers nearly all days, so the
// answer is close to n * m and does not fit in an int. mode 2: short shows.
// mode 3: all groups arrive on a handful of days.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], tmax = P[3], mode = P[4];
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < n; i++) {
    long long t = (mode == 3) ? 1 + pick(0, 4) * (tmax / 5) : pick(1, tmax);
    if (t > tmax) t = tmax;
    out += std::to_string(t);
    out += (i + 1 < n ? ' ' : '\n');
  }
  for (long long j = 0; j < m; j++) {
    long long a, b;
    if (mode == 1) {
      a = pick(1, 3);
      b = tmax - pick(0, 2);
    } else if (mode == 2) {
      a = pick(1, tmax);
      b = a + pick(0, tmax / 1000);
      if (b > tmax) b = tmax;
    } else {
      a = pick(1, tmax);
      b = pick(1, tmax);
      if (a > b) { long long t = a; a = b; b = t; }
    }
    out += std::to_string(a) + " " + std::to_string(b) + "\n";
  }
}
