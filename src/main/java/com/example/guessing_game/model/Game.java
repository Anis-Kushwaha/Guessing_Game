package com.example.guessing_game.model;

import java.util.Random;

public class Game {
    private int level = 1;
    private int random;
    private boolean waitingForReplay = false;

    public Game() {
        generate();
    }

    private void generate() {
        Random r = new Random();
        if (level == 1)
            random = r.nextInt(10) + 1;
        else
            random = r.nextInt(20) + 1;
    }

    public String guess(int userGuess) {
        if (waitingForReplay) {
            return "Your Guess was wrong !" +
                    "Click RESET to play again";
        }
        if (userGuess == random) {
            if (level == 1) {
                level = 2;
                generate();
                return "Correct! LEVEL 2 (1–20)";
            } else {
                waitingForReplay = true;
                return "Correct! YOU WON 10 RS 🎉";
            }
        } else {
            waitingForReplay = true;
            return "Wrong! Actual number was " + random;
        }
    }

    public void reset() {
        level = 1;
        waitingForReplay = false;
        generate();
    }

    public int getLevel() {
        return level;
    }
}
