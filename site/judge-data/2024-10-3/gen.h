// P = {seed, M, N, bombs, maxRadius, stonePermille, qPermille, layout}
// layout 0: stones scattered at random (stonePermille per thousand cells).
// layout 1: no stones. layout 2: every other row is a wall with one gap, on
// alternating sides, so the only way through is a long winding corridor.
// layout 3: no stones; the start is in the corner and bombs of radius maxRadius
// stand on a square lattice whose spacing is given in the stonePermille slot, so
// one small blast sets off the whole lattice.
// q is qPermille per thousand of the cells that can be reached from the start
// at all, so an answer always exists.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long M = P[1], N = P[2], bombs = P[3], maxRadius = P[4], stone = P[5], qPer = P[6], layout = P[7];
  static int g[500][500];
  static int seen[500][500];
  static int qr[250000], qc[250000];
  for (long long r = 0; r < M; r++)
    for (long long c = 0; c < N; c++) {
      g[r][c] = 0;
      seen[r][c] = 0;
      if (layout == 0 && pick(0, 999) < stone) g[r][c] = -1;
      if (layout == 2 && r % 2 == 1) g[r][c] = -1;
    }
  if (layout == 2)
    for (long long r = 1; r < M; r += 2) g[r][(r / 2) % 2 == 0 ? N - 1 : 0] = 0;

  long long sr = (layout >= 2) ? 0 : pick(0, M - 1), sc = (layout >= 2) ? 0 : pick(0, N - 1);
  g[sr][sc] = -2;
  if (layout == 3) {
    long long placed = 0, step = stone < 1 ? 1 : stone;
    for (long long r = 0; r < M && placed < bombs; r += step)
      for (long long c = 0; c < N && placed < bombs; c += step) {
        if (g[r][c] != 0) continue;
        g[r][c] = (int)maxRadius;
        placed++;
      }
    bombs = 0;   // none placed at random
  }
  // make sure the start has at least one free neighbour
  {
    const int ar[4] = {1, -1, 0, 0}, ac[4] = {0, 0, 1, -1};
    bool open = false;
    for (int k = 0; k < 4; k++) {
      long long nr = sr + ar[k], nc = sc + ac[k];
      if (nr >= 0 && nr < M && nc >= 0 && nc < N && g[nr][nc] != -1) open = true;
    }
    if (!open) { if (sr + 1 < M) g[sr + 1][sc] = 0; else g[sr - 1][sc] = 0; }
  }

  for (long long b = 0, tries = 0; b < bombs && tries < bombs * 50; tries++) {
    long long r = pick(0, M - 1), c = pick(0, N - 1);
    if (g[r][c] != 0) continue;
    g[r][c] = (int)pick(1, maxRadius);
    b++;
  }

  // how many cells can be reached from the start
  long long head = 0, tail = 0, comp = 0;
  qr[tail] = (int)sr; qc[tail] = (int)sc; tail++;
  seen[sr][sc] = 1;
  const int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
  while (head < tail) {
    int r = qr[head], c = qc[head]; head++; comp++;
    for (int k = 0; k < 4; k++) {
      int nr = r + dr[k], nc = c + dc[k];
      if (nr < 0 || nr >= M || nc < 0 || nc >= N || g[nr][nc] == -1 || seen[nr][nc]) continue;
      seen[nr][nc] = 1; qr[tail] = nr; qc[tail] = nc; tail++;
    }
  }
  long long q = comp * qPer / 1000;
  if (q < 2) q = 2;
  if (q > comp) q = comp;

  out += std::to_string(M) + " " + std::to_string(N) + " " + std::to_string(q) + "\n";
  for (long long r = 0; r < M; r++) {
    for (long long c = 0; c < N; c++) { if (c) out += ' '; out += std::to_string(g[r][c]); }
    out += '\n';
  }
}
