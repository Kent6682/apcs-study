// P = {seed, n, k, mode, top}
// mode 0: random lengths in [1, top].
// mode 1: every ribbon has length top.
// mode 2: one ribbon of length top, all the others have length 1.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], k = P[2], mode = P[3], top = P[4];
  out.reserve((size_t)(n * 11 + 32));
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0) v = pick(1, top);
    else if (mode == 1) v = top;
    else v = (i == 0) ? top : 1;
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
