// P = {seed, n, mode, top}
// mode 0: random in [-top, top].
// mode 1: strictly increasing: the answer is n.
// mode 2: strictly decreasing: the answer is 1.
// mode 3: all equal: the answer is 1 (strictly increasing).
// mode 4: a rising zigzag: i / 2 + (i % 2) * top, many near-equal neighbours.
// mode 5: random in [1, top] with a small top: many repeats.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], mode = P[2], top = P[3];
  out.reserve((size_t)(n * 12 + 32));
  out += std::to_string(n) + "\n";
  for (long long i = 0; i < n; i++) {
    long long v;
    if (mode == 0) v = pick(-top, top);
    else if (mode == 1) v = -1000000000 + i * 5000;
    else if (mode == 2) v = 1000000000 - i * 5000;
    else if (mode == 3) v = 7;
    else if (mode == 4) v = i / 2 + (i % 2) * top;
    else v = pick(1, top);
    out += std::to_string(v);
    out += (i + 1 < n ? ' ' : '\n');
  }
}
