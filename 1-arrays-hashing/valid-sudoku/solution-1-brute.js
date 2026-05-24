/**
 * @param {character[][]} board
 * @return {boolean}
 */
export function isValidSudoku(board) {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const val = board[r][c];
      if (val === '.') continue;
      if (!isValidAt(board, r, c, val)) return false;
    }
  }
  return true;
}

function isValidAt(board, row, col, val) {
  for (let c = 0; c < 9; c++) {
    if (c !== col && board[row][c] === val) return false;
  }
  for (let r = 0; r < 9; r++) {
    if (r !== row && board[r][col] === val) return false;
  }
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === val) return false;
    }
  }
  return true;
}
