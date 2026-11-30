// P = {seed, R, C, mode, percent}
// mode 0: random land (percent of the cells).
// mode 1: all land: one island of R * C cells (the deepest recursion).
// mode 2: a chessboard: no two land cells touch, every island has area 1.
// mode 3: a snake: land rows joined at alternating ends, one long thin island.
// mode 4: land with water lines every 7 rows and 9 columns: many equal rectangles.
// The grid is written row by row (only <string> is available here).
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long R = P[1], C = P[2], mode = P[3], percent = P[4];
  out.reserve((size_t)(R * (C + 1) + 32));
  out += std::to_string(R) + " " + std::to_string(C) + "\n";
  for (long long r = 0; r < R; r++) {
    for (long long c = 0; c < C; c++) {
      bool land;
      if (mode == 0) land = pick(1, 100) <= percent;
      else if (mode == 1) land = true;
      else if (mode == 2) land = (r + c) % 2 == 0;
      else if (mode == 3) land = (r % 2 == 0) || (c == (((r / 2) % 2 == 0) ? C - 1 : 0));
      else land = (r % 7 != 6) && (c % 9 != 8);
      out += land ? '#' : '.';
    }
    out += '\n';
  }
}
