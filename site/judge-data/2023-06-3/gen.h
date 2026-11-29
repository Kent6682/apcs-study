// P = {seed, len, openPermille, closePermille, maxDepth, style, farPermille}
// Writes a command string of at most `len` characters, one command at a time.
// openPermille / closePermille: how often the next command opens or closes a loop.
// style 0: repeat counts 1..9 at random; style 1: every loop repeats once;
// style 2: every loop repeats 9 times.
// The product of the repeat counts of nested loops never exceeds CAP: a loop that
// would pass it gets a smaller count. With at most len / 3 commands and loops, the
// total distance stays below 89 * CAP * len / 3 < 2^60.
// farPermille: how many T commands per thousand jump to 10 or 99.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long len = P[1], openPm = P[2], closePm = P[3], maxDepth = P[4], style = P[5], farPm = P[6];
  const long long CAP = 250000000000LL;
  int* times = new int[len / 2 + 2];   // repeat counts of the loops that are open now
  long long depth = 0, product = 1;
  long long lacking = 0;               // open loops that hold no T yet (always the innermost ones)
  bool firstT = true;

  for (;;) {
    long long remaining = len - (long long)out.size();
    bool canT = remaining - 3 >= depth;
    bool canOpen = depth < maxDepth && remaining - 2 >= depth + 1 + 3;
    bool canClose = depth > 0 && lacking == 0;
    long long roll = pick(0, 999);
    int what;   // 0 T, 1 open, 2 close
    if (roll < openPm && canOpen) what = 1;
    else if (roll < openPm + closePm && canClose) what = 2;
    else if (canT) what = 0;
    else if (canClose) what = 2;
    else break;

    if (what == 0) {
      long long v = (pick(0, 999) < farPm) ? (pick(0, 1) ? 10 : 99) : pick(10, 99);
      if (firstT && v == 10) v = 99;   // the pointer starts at 10: the first move should not be free
      firstT = false;
      out += 'T';
      out += std::to_string(v);
      lacking = 0;
    } else if (what == 1) {
      long long x = style == 1 ? 1 : style == 2 ? 9 : pick(1, 9);
      while (x > 1 && product * x > CAP) x--;
      times[depth++] = (int)x;
      product *= x;
      lacking++;
      out += 'L';
      out += (char)('0' + x);
    } else {
      depth--;
      product /= times[depth];
      out += 'E';
    }
  }
  out += '\n';
  delete[] times;
}
