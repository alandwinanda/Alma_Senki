import * as Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  private player: Phaser.Physics.Arcade.Sprite;
  private platforms: Phaser.Physics.Arcade.StaticGroup;
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private jumpKey: Phaser.Input.Keyboard.Key;
  private scoreText: Phaser.GameObjects.Text;
  private score: number = 0;

  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    // Untuk sementara kita akan create graphics sederhana
    // Nanti bisa diganti dengan sprite yang sebenarnya
    this.createPlaceholderGraphics();
  }

  create() {
    // Setup input
    this.cursors = this.input.keyboard.createCursorKeys();
    this.jumpKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Create platforms
    this.createPlatforms();

    // Create player
    this.createPlayer();

    // Setup collision
    this.physics.add.collider(this.player, this.platforms);

    // Score text
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
      fontSize: '24px',
      color: '#fff',
      fontStyle: 'bold'
    });
    this.scoreText.setStroke('#000', 4);

    // Instructions
    this.add.text(400, 50, 'Gunakan ← → untuk bergerak, Spasi untuk lompat', {
      fontSize: '16px',
      color: '#fff',
      fontStyle: 'bold'
    }).setOrigin(0.5).setStroke('#000', 3);
  }

  update() {
    if (!this.player || !this.player.body) {
      return;
    }

    // Movement kiri-kanan
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-160);
      this.player.anims.play('left', true);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(160);
      this.player.anims.play('right', true);
    } else {
      this.player.setVelocityX(0);
      this.player.anims.play('idle', true);
    }

    // Jump mechanic
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    if ((this.cursors.up.isDown || this.jumpKey.isDown) && body.touching.down) {
      this.player.setVelocityY(-330);
    }

    // Keep player in bounds
    if (this.player.x < 0) {
      this.player.x = 0;
    } else if (this.player.x > 800) {
      this.player.x = 800;
    }
  }

  private createPlaceholderGraphics() {
    // Create placeholder untuk player (kotak hijau dengan mata sederhana)
    const graphics = this.make.graphics({});

    // Body
    graphics.fillStyle(0x2ecc71, 1);
    graphics.fillRect(0, 0, 32, 48);

    // Outline
    graphics.lineStyle(2, 0x27ae60, 1);
    graphics.strokeRect(0, 0, 32, 48);

    // Eyes
    graphics.fillStyle(0xffffff, 1);
    graphics.fillCircle(10, 15, 4);
    graphics.fillCircle(22, 15, 4);

    graphics.fillStyle(0x000000, 1);
    graphics.fillCircle(10, 15, 2);
    graphics.fillCircle(22, 15, 2);

    // Smile
    graphics.lineStyle(2, 0x000000, 1);
    graphics.beginPath();
    graphics.arc(16, 20, 8, 0, Math.PI, false);
    graphics.strokePath();

    graphics.generateTexture('player', 32, 48);
    graphics.destroy();

    // Create placeholder untuk platform
    const platformGraphics = this.make.graphics({});
    platformGraphics.fillStyle(0x8B4513, 1);
    platformGraphics.fillRect(0, 0, 400, 32);
    platformGraphics.lineStyle(2, 0x654321, 1);
    platformGraphics.strokeRect(0, 0, 400, 32);
    platformGraphics.generateTexture('platform', 400, 32);
    platformGraphics.destroy();

    // Create small platform
    const smallPlatformGraphics = this.make.graphics({});
    smallPlatformGraphics.fillStyle(0x8B4513, 1);
    smallPlatformGraphics.fillRect(0, 0, 200, 32);
    smallPlatformGraphics.lineStyle(2, 0x654321, 1);
    smallPlatformGraphics.strokeRect(0, 0, 200, 32);
    smallPlatformGraphics.generateTexture('platform-small', 200, 32);
    smallPlatformGraphics.destroy();
  }

  private createPlatforms() {
    this.platforms = this.physics.add.staticGroup();

    // Ground
    this.platforms.create(200, 568, 'platform').setScale(1).refreshBody();
    this.platforms.create(600, 568, 'platform').setScale(1).refreshBody();

    // Platforms
    this.platforms.create(600, 400, 'platform-small');
    this.platforms.create(50, 300, 'platform-small');
    this.platforms.create(750, 250, 'platform-small');
    this.platforms.create(400, 150, 'platform-small');
  }

  private createPlayer() {
    // Create player sprite
    this.player = this.physics.add.sprite(100, 450, 'player');
    this.player.setBounce(0.1);
    this.player.setCollideWorldBounds(true);

    // Create animations
    this.anims.create({
      key: 'left',
      frames: [{ key: 'player', frame: 0 }],
      frameRate: 10,
      repeat: -1
    });

    this.anims.create({
      key: 'idle',
      frames: [{ key: 'player', frame: 0 }],
      frameRate: 10,
      repeat: -1
    });

    this.anims.create({
      key: 'right',
      frames: [{ key: 'player', frame: 0 }],
      frameRate: 10,
      repeat: -1
    });
  }
}
