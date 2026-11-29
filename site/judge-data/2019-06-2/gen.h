// P = {seed, n, m, mode, a}
// All values are different, at least 0 and below 10^6.
// mode 0: random: increasing values with gaps of 1..a, handed out to the cells at random.
// mode 1: a snake along the rows: the values rise by `a` from cell to cell and end at
//         999999, so the robot visits every cell and the sum is as large as it gets.
// mode 2: a snake along the columns.
// mode 3: a spiral from the outside to the middle.
// mode 4: random like mode 0, but the values start at 10^6 - n * m * a (large numbers).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], m = P[2], mode = P[3], a = P[4];
  long long cells = n * m;
  long long* v = new long long[cells];   // v[i * m + j]
  if (mode == 0 || mode == 4) {
    long long at = (mode == 4) ? 1000000 - cells * a - 1 : pick(0, 5) - 1;
    for (long long k = 0; k < cells; k++) { at += pick(1, a); v[k] = at; }
    for (long long k = cells - 1; k >= 1; k--) { long long o = pick(0, k); long long t = v[k]; v[k] = v[o]; v[o] = t; }
  } else {
    // order[k] = the cell that is visited k-th
    long long* order = new long long[cells];
    long long count = 0;
    if (mode == 1) {
      for (long long i = 0; i < n; i++) for (long long j = 0; j < m; j++) order[count++] = i * m + (i % 2 == 0 ? j : m - 1 - j);
    } else if (mode == 2) {
      for (long long j = 0; j < m; j++) for (long long i = 0; i < n; i++) order[count++] = (j % 2 == 0 ? i : n - 1 - i) * m + j;
    } else {
      long long top = 0, bottom = n - 1, left = 0, right = m - 1;
      while (top <= bottom && left <= right) {
        for (long long j = left; j <= right; j++) order[count++] = top * m + j;
        for (long long i = top + 1; i <= bottom; i++) order[count++] = i * m + right;
        if (top < bottom) for (long long j = right - 1; j >= left; j--) order[count++] = bottom * m + j;
        if (left < right) for (long long i = bottom - 1; i > top; i--) order[count++] = i * m + left;
        top++; bottom--; left++; right--;
      }
    }
    for (long long k = 0; k < cells; k++) v[order[k]] = 999999 - (cells - 1 - k) * a;
    delete[] order;
  }
  out.reserve((size_t)(cells * 8 + 32));
  out += std::to_string(n) + " " + std::to_string(m) + "\n";
  for (long long i = 0; i < n; i++)
    for (long long j = 0; j < m; j++) { out += std::to_string(v[i * m + j]); out += (j + 1 < m ? ' ' : '\n'); }
  delete[] v;
}
