// P = {seed, n, k, maxd, mode}; mode 0 random distances, 1 points on a line
// (distance = gap between positions), which gives clear clusters.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  long long n = P[1], k = P[2], maxd = P[3], mode = P[4];
  static long long d[500][500];
  if (mode == 1) {
    static long long pos[500];
    for (long long i = 0; i < n; i++) pos[i] = (long long)(rnd() % (unsigned long long)maxd);
    for (long long i = 0; i < n; i++)
      for (long long j = 0; j < n; j++) {
        long long g = pos[i] > pos[j] ? pos[i] - pos[j] : pos[j] - pos[i];
        d[i][j] = (i == j) ? 0 : g + 1;
      }
  } else {
    for (long long i = 0; i < n; i++) {
      d[i][i] = 0;
      for (long long j = i + 1; j < n; j++) d[i][j] = d[j][i] = (long long)(rnd() % (unsigned long long)maxd) + 1;
    }
  }
  out += std::to_string(n) + " " + std::to_string(k) + "\n";
  for (long long i = 0; i < n; i++)
    for (long long j = 0; j < n; j++) {
      out += std::to_string(d[i][j]);
      out += (j + 1 < n ? ' ' : '\n');
    }
}
