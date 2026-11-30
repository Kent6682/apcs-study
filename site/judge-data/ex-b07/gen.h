// P = {seed, n, k, mode}
// The ids are distinct: id = (i * 999999937 + seed * 12345) mod 10^9 + 1 is one-to-one for i < 10^9.
// mode 0: every score random in [0, 100].
// mode 1: every score in [90, 100]: many equal totals and equal math scores.
// mode 2: everybody has the same scores: the order is by id alone.
// mode 3: every total is 200 and math is in [50, 100]: the order is by math, then by id.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3];
  out.reserve((size_t)(n * 24 + 32));
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < n; i++) {
    long long id = (i * 999999937LL + P[0] * 12345LL) % 1000000000LL + 1;
    long long c, e, m;
    if (mode == 0) { c = pick(0, 100); e = pick(0, 100); m = pick(0, 100); }
    else if (mode == 1) { c = pick(90, 100); e = pick(90, 100); m = pick(90, 100); }
    else if (mode == 2) { c = 77; e = 88; m = 99; }
    else { c = pick(50, 100); e = 50; m = 150 - c; }
    out += std::to_string(id) + " " + std::to_string(c) + " " + std::to_string(e) + " " + std::to_string(m) + "\n";
  }
}
