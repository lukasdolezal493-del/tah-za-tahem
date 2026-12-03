import { Chessboard, COLOR, INPUT_EVENT_TYPE } from 'cm-chessboard/src/Chessboard.js';
import { Arrows, ARROW_TYPE } from 'cm-chessboard/src/extensions/arrows/Arrows.js';
import { Markers, MARKER_TYPE } from 'cm-chessboard/src/extensions/markers/Markers.js';
import { PromotionDialog, PROMOTION_DIALOG_RESULT_TYPE } from 'cm-chessboard/src/extensions/promotion-dialog/PromotionDialog.js';
import 'cm-chessboard/assets/chessboard.css';
import 'cm-chessboard/assets/extensions/arrows/arrows.css';
import 'cm-chessboard/assets/extensions/markers/markers.css';
import 'cm-chessboard/assets/extensions/promotion-dialog/promotion-dialog.css';
import '../board-skins.css';
import { loadBoardSkin, loadPieceSet } from './board-skin.js';
import { Chess } from 'chess.js';

/**
 * Šachovnice, na které se táhne za stranu na tahu (tedy za obě barvy).
 * getFen() vrací aktuální pozici, onMove(uci) se zavolá po platném tahu.
 */
export function createBoard(el, { getFen, onMove, canMove, orientation = 'w' }) {
  const board = new Chessboard(el, {
    position: getFen(),
    orientation: orientation === 'b' ? COLOR.black : COLOR.white,
    assetsUrl: import.meta.env.BASE_URL + 'cm/',
    style: { cssClass: 'skin-' + loadBoardSkin(), pieces: { file: `pieces/${loadPieceSet()}.svg` }, animationDuration: 200 },
    extensions: [{ class: Arrows }, { class: Markers, props: { autoMarkers: null } }, { class: PromotionDialog }],
  });

  board.enableMoveInput((event) => {
    if (!canMove()) return false;
    const chess = new Chess(getFen());
    if (event.type === INPUT_EVENT_TYPE.moveInputStarted) {
      const piece = chess.get(event.squareFrom);
      return !!piece && piece.color === chess.turn();
    }
    if (event.type === INPUT_EVENT_TYPE.validateMoveInput) {
      const legal = chess.moves({ square: event.squareFrom, verbose: true }).filter((m) => m.to === event.squareTo);
      if (!legal.length) return false;
      if (legal[0].promotion) {
        const color = chess.turn() === 'w' ? COLOR.white : COLOR.black;
        board.showPromotionDialog(event.squareTo, color, (res) => {
          if (res.type === PROMOTION_DIALOG_RESULT_TYPE.pieceSelected) {
            onMove(event.squareFrom + event.squareTo + res.piece.charAt(1));
          } else {
            board.setPosition(getFen(), false);
          }
        });
        return true;
      }
      setTimeout(() => onMove(event.squareFrom + event.squareTo), 0);
      return true;
    }
    return undefined;
  });

  return {
    destroy: () => board.destroy(),
    setPosition: (fen, animated = true) => board.setPosition(fen, animated),
    setOrientation: (color, animated = false) => board.setOrientation(color === 'b' ? COLOR.black : COLOR.white, animated),
    flip: () => board.setOrientation(board.getOrientation() === COLOR.white ? COLOR.black : COLOR.white, true),
    showArrow: (uci, type = 'success') => {
      board.removeArrows();
      if (uci) board.addArrow(ARROW_TYPE[type], uci.slice(0, 2), uci.slice(2, 4));
    },
    clearArrows: () => board.removeArrows(),
    markSquare: (sq) => { board.removeMarkers(); board.addMarker(MARKER_TYPE.circlePrimary, sq); },
    clearMarks: () => board.removeMarkers(),
  };
}
