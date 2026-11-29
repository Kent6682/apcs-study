// P = {seed, m, n, mode, lo, hi}
// mode 0: every cell at random in [lo, hi]
// mode 1: mostly small losses (-3..-1) with a few big gains (hi) scattered about:
//         it pays to walk a long way along a row to collect them
// mode 2: gains in the odd columns and losses in the even ones, the other way
//         round in the next row
// mode 3: every row is positive on one half and negative on the other, the halves
//         swapping from row to row: the best way crosses over each time
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long m = P[1], n = P[2], mode = P[3], lo = P[4], hi = P[5];
  out.reserve((size_t)(m * n * 5 + 32));
  out += std::to_string(m) + " " + std::to_string(n) + "\n";
  for (long long i = 0; i < m; i++) {
    for (long long j = 0; j < n; j++) {
      long long v;
      if (mode == 0) v = pick(lo, hi);
      else if (mode == 1) v = (pick(0, 19) == 0) ? hi : -pick(1, 3);
      else if (mode == 2) v = ((i + j) % 2 == 0) ? pick(1, hi) : pick(lo, -1);
      else { bool leftGood = (i % 2 == 0); bool inLeft = j < n / 2; v = (leftGood == inLeft) ? pick(1, hi) : pick(lo, -1); }
      out += std::to_string(v);
      out += (j + 1 < n ? ' ' : '\n');
    }
  }
}
