import { Component, OnInit, OnDestroy } from '@angular/core';
import * as Phaser from 'phaser';
import { GameScene } from './scenes/game-scene';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.scss']
})
export class GameComponent implements OnInit, OnDestroy {
  private game: Phaser.Game;

  constructor() { }

  ngOnInit() {
    this.initGame();
  }

  ngOnDestroy() {
    if (this.game) {
      this.game.destroy(true);
    }
  }

  private initGame() {
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: 'game-container',
      backgroundColor: '#87CEEB',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { x: 0, y: 300 },
          debug: false
        }
      },
      scene: [GameScene]
    };

    this.game = new Phaser.Game(config);
  }
}
