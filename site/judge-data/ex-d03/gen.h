// P = {seed, R, C, q, mode, top}
// mode 0: random coins in [0, top], random rectangles.
// mode 1: every cell holds top (the sums reach 10^15), random rectangles.
// mode 2: random coins, the queries take turns: the whole map, then a single cell.
// mode 3: random coins, thin rectangles (a single row or a single column).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long R = P[1], C = P[2], q = P[3], mode = P[4], top = P[5];
  out.reserve((size_t)(R * C * 11 + q * 20 + 32));
  out += std::to_string(R) + " " + std::to_string(C) + " " + std::to_string(q) + "\n";
  for (long long r = 0; r < R; r++) {
    for (long long c = 0; c < C; c++) {
      out += std::to_string(mode == 1 ? top : pick(0, top));
      out += (c + 1 < C ? ' ' : '\n');
    }
  }
  for (long long k = 0; k < q; k++) {
    long long r1, c1, r2, c2;
    if (mode == 2) {
      if (k % 2 == 0) { r1 = 1; c1 = 1; r2 = R; c2 = C; }
      else { r1 = r2 = pick(1, R); c1 = c2 = pick(1, C); }
    } else if (mode == 3) {
      if (k % 2 == 0) { r1 = r2 = pick(1, R); c1 = pick(1, C); c2 = pick(c1, C); }
      else { c1 = c2 = pick(1, C); r1 = pick(1, R); r2 = pick(r1, R); }
    } else {
      r1 = pick(1, R); r2 = pick(1, R); if (r1 > r2) { long long t = r1; r1 = r2; r2 = t; }
      c1 = pick(1, C); c2 = pick(1, C); if (c1 > c2) { long long t = c1; c1 = c2; c2 = t; }
    }
    out += std::to_string(r1) + " " + std::to_string(c1) + " " + std::to_string(r2) + " " + std::to_string(c2) + "\n";
  }
}
