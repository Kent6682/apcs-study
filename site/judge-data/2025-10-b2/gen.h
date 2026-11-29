// P = {seed, R, C, maxv, turns, noise}
// Photo A is random with values in [0, maxv]. Photo B is A turned clockwise
// `turns` times (0..3), after which about `noise` per thousand cells are changed.
// When the turned photo would not be R x C (turns odd and R != C), B is turned
// twice instead. turns = 4 makes B an unrelated random photo.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  long long R = P[1], C = P[2], maxv = P[3], turns = P[4], noise = P[5];
  static int a[200][200], b[200][200];
  for (long long r = 0; r < R; r++)
    for (long long c = 0; c < C; c++) a[r][c] = (int)(rnd() % (unsigned long long)(maxv + 1));
  if (turns % 2 == 1 && R != C && turns != 4) turns = 2;
  for (long long r = 0; r < R; r++)
    for (long long c = 0; c < C; c++) {
      int v;
      if (turns == 0) v = a[r][c];
      else if (turns == 1) v = a[R - 1 - c][r];          // a turned clockwise once (R == C here)
      else if (turns == 2) v = a[R - 1 - r][C - 1 - c];
      else if (turns == 3) v = a[c][C - 1 - r];
      else v = (int)(rnd() % (unsigned long long)(maxv + 1));
      if ((long long)(rnd() % 1000) < noise) v = (int)(rnd() % (unsigned long long)(maxv + 1));
      b[r][c] = v;
    }
  out += std::to_string(R) + " " + std::to_string(C) + "\n";
  for (long long r = 0; r < R; r++) {
    for (long long c = 0; c < C; c++) { if (c) out += ' '; out += std::to_string(a[r][c]); }
    out += '\n';
  }
  for (long long r = 0; r < R; r++) {
    for (long long c = 0; c < C; c++) { if (c) out += ' '; out += std::to_string(b[r][c]); }
    out += '\n';
  }
}
