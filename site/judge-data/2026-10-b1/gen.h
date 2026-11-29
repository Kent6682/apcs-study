// P = {seed, R, C, K, smax, tmax, ymax, corner}
// A hidden map of treasure values is drawn first; each survey then reports the
// values it sees, changed by the rules in the statement.
// corner = 1 puts most centres near the border, so surveys reach outside the map.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long R = P[1], C = P[2], K = P[3], smax = P[4], tmax = P[5], ymax = P[6], corner = P[7];
  static int y[101][101];
  for (long long i = 1; i <= R; i++)
    for (long long j = 1; j <= C; j++) y[i][j] = (int)pick(0, ymax);

  out += std::to_string(R) + " " + std::to_string(C) + "\n" + std::to_string(K) + "\n";
  for (long long q = 0; q < K; q++) {
    long long r = pick(1, R), c = pick(1, C);
    if (corner && pick(0, 3) != 0) {
      r = pick(0, 1) ? pick(1, R < 3 ? R : 3) : pick(R > 2 ? R - 2 : 1, R);
      c = pick(0, 1) ? pick(1, C < 3 ? C : 3) : pick(C > 2 ? C - 2 : 1, C);
    }
    long long sv = pick(0, smax), tv = pick(0, tmax);
    out += std::to_string(r) + " " + std::to_string(c) + " " + std::to_string(sv) + " " + std::to_string(tv) + "\n";
    for (long long i = r - sv; i <= r + sv; i++) {
      for (long long j = c - tv; j <= c + tv; j++) {
        long long x;
        if (i < 1 || i > R || j < 1 || j > C) x = -1;
        else {
          x = y[i][j];
          if (i == 1 || i == R) x += 1;
          if (i == r && j == c) x *= 2;
        }
        if (j > c - tv) out += ' ';
        out += std::to_string(x);
      }
      out += '\n';
    }
  }
}
