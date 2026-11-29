// P = {seed, n, L, mode}
// n different cutting places strictly between 0 and L (needs n < L).
// mode 0: random places, cut in random order
// mode 1: random places, cut from left to right   (every cut is on a long piece)
// mode 2: random places, cut from right to left
// mode 3: random places, cut by halving: the middle one first, then the middles of
//         the two halves, and so on                (the cheapest order)
// mode 4: the places are next to each other in the middle of the stick, random order
// mode 5: the outermost places first, working inwards from both ends in turn
// The lines are written in random order, not in the order of the cuts.
static void gen(const long long* P, std::string& out) {
  unsigned long long s = (unsigned long long)P[0] * 2654435761ULL + 88172645463325252ULL;
  auto rnd = [&]() { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return s; };
  auto pick = [&](long long lo, long long hi) { return lo + (long long)(rnd() % (unsigned long long)(hi - lo + 1)); };
  long long n = P[1], L = P[2], mode = P[3];
  int* x = new int[n];          // the places, sorted
  int* turn = new int[n];       // turn[j]: when place j (in sorted order) is cut, 1-based

  if (mode == 4) {
    long long first = (L - n) / 2;
    if (first < 1) first = 1;
    for (long long j = 0; j < n; j++) x[j] = (int)(first + j);
  } else {
    // pick n of the L - 1 places: walk over them and keep each with the right chance
    long long need = n, left = L - 1, j = 0;
    for (long long v = 1; v < L && need > 0; v++, left--) {
      if ((long long)(rnd() % (unsigned long long)left) < need) { x[j++] = (int)v; need--; }
    }
  }

  if (mode == 1) { for (long long j = 0; j < n; j++) turn[j] = (int)(j + 1); }
  else if (mode == 2) { for (long long j = 0; j < n; j++) turn[j] = (int)(n - j); }
  else if (mode == 3) {
    // breadth-first over the halves, with two arrays as a queue of ranges
    long long* qa = new long long[n + 1]; long long* qb = new long long[n + 1];
    long long head = 0, tail = 0, t = 1;
    qa[tail] = 0; qb[tail] = n - 1; tail++;
    while (head < tail) {
      long long a = qa[head], b = qb[head]; head++;
      if (a > b) continue;
      long long mid = (a + b) / 2;
      turn[mid] = (int)t++;
      if (a <= mid - 1) { qa[tail] = a; qb[tail] = mid - 1; tail++; }
      if (mid + 1 <= b) { qa[tail] = mid + 1; qb[tail] = b; tail++; }
    }
    delete[] qa; delete[] qb;
  }
  else if (mode == 5) {
    long long lo = 0, hi = n - 1, t = 1;
    while (lo <= hi) { turn[lo++] = (int)t++; if (lo <= hi) turn[hi--] = (int)t++; }
  }
  else {
    for (long long j = 0; j < n; j++) turn[j] = (int)(j + 1);
    for (long long j = n - 1; j > 0; j--) { long long q = pick(0, j); int tmp = turn[j]; turn[j] = turn[q]; turn[q] = tmp; }
  }

  // write the lines in random order
  int* order = new int[n];
  for (long long j = 0; j < n; j++) order[j] = (int)j;
  for (long long j = n - 1; j > 0; j--) { long long q = pick(0, j); int tmp = order[j]; order[j] = order[q]; order[q] = tmp; }
  out.reserve((size_t)(n * 16 + 32));
  out += std::to_string(n) + " " + std::to_string(L) + "\n";
  for (long long j = 0; j < n; j++) {
    out += std::to_string(x[order[j]]); out += ' ';
    out += std::to_string(turn[order[j]]); out += '\n';
  }
  delete[] x; delete[] turn; delete[] order;
}
