function validMoves([startX, startY]) {
  let moves = [];
  moves.push([startX + 1, startY + 2]);
  moves.push([startX + 1, startY - 2]);
  moves.push([startX + 2, startY + 1]);
  moves.push([startX + 2, startY - 1]);
  moves.push([startX - 1, startY + 2]);
  moves.push([startX - 1, startY - 2]);
  moves.push([startX - 2, startY + 1]);
  moves.push([startX - 2, startY - 1]);
  moves = moves.filter((move) => {
    let [moveX, moveY] = move;
    if (moveX >= 0 && moveX <= 7 && moveY >= 0 && moveY <= 7) return true;
  });
  return moves;
}
function knightMoves(start, end) {
  let queue = [start];
  let visited = new Set();
  let parent = {};
  visited.add(JSON.stringify(start));
  while (queue.length !== 0) {
    let square = queue.shift();
    if (square[0] === end[0] && square[1] === end[1]) {
      //finish
      let result = [];
      let current = JSON.stringify(end);
      while (true) {
        result.unshift(JSON.parse(current));
        if (current === JSON.stringify(start)) break;
        current = parent[current];
      }
      return result;
    } else {
      let moves = validMoves(square);
      moves.forEach((move) => {
        let moveStr = JSON.stringify(move);
        if (!visited.has(moveStr)) {
          parent[JSON.stringify(move)] = JSON.stringify(square);
          visited.add(moveStr);
          queue.push(move);
        }
      });
    }
  }
}
console.log(knightMoves([0, 0], [5, 3]));
