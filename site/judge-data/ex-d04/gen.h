// P = {seed, R, C, mode, top}
// mode 0: random costs in [1, top].
// mode 1: every cost is top (the answer is (R + C - 1) * top, past int).
// mode 2: costs are top everywhere except a cheap staircase path of 1s.
// mode 3: the cheap cells are on the far side: the first row and the last column are 1.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long R = P[1], C = P[2], mode = P[3], top = P[4];
  out.reserve((size_t)(R * C * 11 + 32));
  out += std::to_string(R) + " " + std::to_string(C) + "\n";
  for (long long r = 0; r < R; r++) {
    for (long long c = 0; c < C; c++) {
      long long v;
      if (mode == 0) v = pick(1, top);
      else if (mode == 1) v = top;
      else if (mode == 2) v = (c == r * (C - 1) / (R > 1 ? R - 1 : 1) || c == (r + 1) * (C - 1) / (R > 1 ? R - 1 : 1)) ? 1 : top;
      else v = (r == 0 || c == C - 1) ? 1 : pick(top / 2, top);
      out += std::to_string(v);
      out += (c + 1 < C ? ' ' : '\n');
    }
  }
}
