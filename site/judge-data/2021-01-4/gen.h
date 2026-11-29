// P = {seed, n, maxC, mode, a}
// n different points with 1 <= x, y <= maxC, written in random order.
// mode 0: random points
// mode 1: a staircase going up and to the right: every fruit can be eaten
// mode 2: a staircase going down to the right: only one can be eaten
// mode 3: only `a` different x values (columns of fruit), y random
// mode 4: only `a` different y values (rows of fruit), x random
// mode 5: `a` blocks side by side; inside a block the fruits go down to the right,
//         and each block is higher than the one before: one fruit per block
// mode 6: mostly up and to the right, with random points mixed in (one in a)
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], maxC = P[2], mode = P[3], a = P[4];
  int* xs = new int[n];
  int* ys = new int[n];
  long long count = 0;
  // a table of points already used, to keep them all different
  long long cap = 1;
  while (cap < 4 * (n + 4)) cap *= 2;
  unsigned long long* table = new unsigned long long[cap];
  for (long long i = 0; i < cap; i++) table[i] = 0;
  auto add = [&](long long x, long long y) -> bool {
    if (x < 1 || y < 1 || x > maxC || y > maxC || count >= n) return false;
    unsigned long long key = (unsigned long long)x * 20000003ULL + (unsigned long long)y;   // different for different points
    unsigned long long h = key * 0x9E3779B97F4A7C15ULL;
    long long at = (long long)(h >> 20) & (cap - 1);
    while (table[at] != 0) { if (table[at] == key) return false; at = (at + 1) & (cap - 1); }
    table[at] = key;
    xs[count] = (int)x; ys[count] = (int)y; count++;
    return true;
  };

  long long step = maxC / (n + 1);
  if (step < 1) step = 1;
  if (mode == 1) { for (long long i = 0; i < n; i++) add(1 + i * step + pick(0, step - 1), 1 + i * step + pick(0, step - 1)); }
  else if (mode == 2) { for (long long i = 0; i < n; i++) add(1 + i * step, maxC - i * step); }
  else if (mode == 5) {
    long long per = n / a + 1, blockSpan = maxC / a;
    long long inner = blockSpan / (per + 1);
    if (inner < 1) inner = 1;
    for (long long b = 0; b < a; b++)
      for (long long i = 0; i < per && count < n; i++) add(1 + b * blockSpan + i * inner, (b + 1) * blockSpan - i * inner);
  }
  long long guard = 0;
  while (count < n && guard < 60 * n + 1000) {
    guard++;
    long long x, y;
    if (mode == 3) { x = 1 + pick(0, a - 1) * (maxC / a); y = pick(1, maxC); }
    else if (mode == 4) { y = 1 + pick(0, a - 1) * (maxC / a); x = pick(1, maxC); }
    else if (mode == 6 && pick(0, a - 1) != 0) { long long t = pick(1, maxC); x = t; y = t + pick(-3, 3); }
    else { x = pick(1, maxC); y = pick(1, maxC); }
    add(x, y);
  }

  for (long long i = count - 1; i > 0; i--) {
    long long j = pick(0, i);
    int t = xs[i]; xs[i] = xs[j]; xs[j] = t;
    t = ys[i]; ys[i] = ys[j]; ys[j] = t;
  }
  out.reserve((size_t)(count * 18 + 16));
  out += std::to_string(count) + "\n";
  for (long long i = 0; i < count; i++) { out += std::to_string(xs[i]); out += ' '; out += std::to_string(ys[i]); out += '\n'; }
  delete[] xs; delete[] ys; delete[] table;
}
