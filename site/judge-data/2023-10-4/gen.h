// P = {seed, n, k, mode, a}
// mode 0: every day uniform in [-a, a]
// mode 1: every day a loss in [-a, -1]
// mode 2: every day a gain in [1, a]
// mode 3: small gains in [1, 100]; about `a` days per thousand are big losses in [-10000, -5000]
// mode 4: gains in [1, a] and losses in [-a, -1] take turns
// mode 5: runs of gains and runs of losses, each run 1 to `a` days, values up to 10000
// mode 6: every day exactly a
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3], a = P[4];
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  long long runLeft = 0, runSign = 1;
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0) v = pick(-a, a);
    else if (mode == 1) v = -pick(1, a);
    else if (mode == 2) v = pick(1, a);
    else if (mode == 3) v = (pick(0, 999) < a) ? -pick(5000, 10000) : pick(1, 100);
    else if (mode == 4) v = (i % 2 == 0) ? pick(1, a) : -pick(1, a);
    else if (mode == 5) {
      if (runLeft == 0) { runLeft = pick(1, a); runSign = -runSign; }
      runLeft--;
      v = runSign * pick(1, 10000);
    } else v = a;
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
