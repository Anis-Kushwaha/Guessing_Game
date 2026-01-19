package com.example.guessing_game.controller;

import com.example.guessing_game.model.Game;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/game")
public class GameController {

    // Start
    @GetMapping("/start")
    public String startGame(HttpSession session) {
        Game game = new Game();
        session.setAttribute("game", game);
        return "Guess a number between 1 and 10";
    }

    // Guess number
    @PostMapping("/guess")
    public String guessNumber(@RequestParam int guess, HttpSession session) {

        Game game = (Game) session.getAttribute("game");

        // Safety: if session expired
        if (game == null) {
            game = new Game();
            session.setAttribute("game", game);
            return "Session restarted. Guess between 1 and 10";
        }

        return game.guess(guess);
    }

    // restarting game
    @PostMapping("/reset")
    public String resetGame(HttpSession session) {
        Game game = new Game();
        session.setAttribute("game", game);
        return "Game reset. Guess a number between 1 and 10";
    }

    // displaying current level
    @GetMapping("/level")
    public int getLevel(HttpSession session) {
        Game game = (Game) session.getAttribute("game");
        return (game == null) ? 1 : game.getLevel();
    }
}
