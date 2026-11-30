// P = {seed, n, mode, top}
// mode 0: random temperatures in [1, top].
// mode 1: strictly falling: no day ever gets a warmer one (the answer is 0, a slow search scans to the end).
// mode 2: strictly rising: every day waits 1.
// mode 3: falling, then one very hot last day: the waits add up to about n^2 / 2 (needs long long).
// mode 4: all equal: equal is not warmer, the answer is 0.
// mode 5: falling runs of length top, each run a little hotter than the one before.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], top = P[3];
  out.reserve((size_t)(n * 11 + 32));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0) v = pick(1, top);
    else if (mode == 1) v = 1000000000 - i;
    else if (mode == 2) v = i + 1;
    else if (mode == 3) v = (i == n - 1) ? 1000000000 : 900000000 - i;
    else if (mode == 4) v = 777;
    else v = 1000 * (i / top) + (top - i % top);
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
