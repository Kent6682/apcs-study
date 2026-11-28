// P = {seed, n, t, maxv, mode}; mode 0 random, 1 strictly decreasing, 2 all ones.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  long long n = P[1], t = P[2], maxv = P[3], mode = P[4];
  out += std::to_string(n) + " " + std::to_string(t) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 1) v = n - i;
    else if (mode == 2) v = 1;
    else v = (long long)(rnd() % (unsigned long long)maxv) + 1;
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
