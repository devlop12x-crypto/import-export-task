import Character from './domain.js'; // Импортируем персонажа из domain.js

export default class Game {          // Делаем класс Game экспортом по умолчанию
    start() {
        console.log('game started');
    }
}

export class GameSavingData { }       // Делаем именованный экспорт
export function readGameSaving() { }  // Делаем именованный экспорт
export function writeGameSaving() { } // Делаем именованный экспорт