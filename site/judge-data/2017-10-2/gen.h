// P = {seed, n, k, mode, a}
// The string is built from runs of one case, upper and lower in turn.
// mode 0: run lengths at random in [1, a].
// mode 1: every run has length k, except that about one in `a` is one shorter, and about
//         one in `a` is one longer or much longer.
// mode 2: every run has length k + 1 (the answer is 2k).
// mode 3: every run has length k (the whole string, or nearly).
// mode 4: every letter at random upper or lower.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3], a = P[4];
  out.reserve((size_t)(n + 32));
  out += std::to_string(k) + "\n";
  bool upper = pick(0, 1) == 1;
  long long made = 0;
  while (made < n) {
    long long len;
    if (mode == 0) len = pick(1, a);
    else if (mode == 1) { long long roll = pick(1, a); len = (roll == 1 && k > 1) ? k - 1 : (roll == 2) ? k + pick(1, 2 * k) : k; }
    else if (mode == 2) len = k + 1;
    else if (mode == 3) len = k;
    else len = 1;
    if (mode == 4) upper = pick(0, 1) == 1;
    for (long long i = 0; i < len && made < n; i++, made++) out += (char)((upper ? 'A' : 'a') + pick(0, 25));
    if (mode != 4) upper = !upper;
  }
  out += '\n';
}
