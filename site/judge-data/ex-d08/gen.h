// P = {seed, n, mode, top}
// mode 0: random in [1, top].
// mode 1: strictly decreasing: every pair is inverted, n(n - 1) / 2 (past int).
// mode 2: strictly increasing: no inversions.
// mode 3: all equal: no inversions (equal is not inverted).
// mode 4: a few distinct values in [1, top] (top small): many equal pairs.
// mode 5: increasing, with the first half and the second half swapped.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], top = P[3];
  out.reserve((size_t)(n * 11 + 32));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0 || mode == 4) v = pick(1, top);
    else if (mode == 1) v = 1000000000 - i;
    else if (mode == 2) v = i + 1;
    else if (mode == 3) v = 5;
    else v = (i < n / 2) ? (n - n / 2) + i + 1 : i - n / 2 + 1;
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
