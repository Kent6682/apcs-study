// P = {seed, R, C, hlo, hhi, vlo, vhi, trap, bad}
// East-west streets are drawn from [hlo, hhi], north-south streets from [vlo, vhi].
// trap = 1 puts 1000 on every street of the southernmost row, which no trip can use.
// The first `bad` rows only have streets from [-1000, -1], so the best trip starts below them.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long R = P[1], C = P[2];
  out += std::to_string(R) + " " + std::to_string(C) + "\n";
  for (long long r = 0; r < R; r++) {
    for (long long c = 0; c + 1 < C; c++) {
      long long v = (P[7] && r == R - 1) ? 1000 : (r < P[8] ? pick(-1000, -1) : pick(P[3], P[4]));
      if (c > 0) out += ' ';
      out += std::to_string(v);
    }
    out += '\n';
  }
  for (long long r = 0; r + 1 < R; r++) {
    for (long long c = 0; c < C; c++) {
      if (c > 0) out += ' ';
      out += std::to_string(r < P[8] ? pick(-1000, -1) : pick(P[5], P[6]));
    }
    out += '\n';
  }
}
