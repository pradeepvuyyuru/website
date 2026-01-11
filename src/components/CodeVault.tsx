"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- PLAYABLE GAME COMPONENTS ---

const PlayableSnake = () => {
  const [snake, setSnake] = useState([{x: 10, y: 10}]);
  const [food, setFood] = useState({x: 15, y: 5});
  const [dir, setDir] = useState({x: 1, y: 0});
  const [gameOver, setGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);

  // Keyboard Controls
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isPlaying) return;
      
      switch(e.key) {
        case "ArrowUp": if (dir.y !== 1) setDir({x: 0, y: -1}); break;
        case "ArrowDown": if (dir.y !== -1) setDir({x: 0, y: 1}); break;
        case "ArrowLeft": if (dir.x !== 1) setDir({x: -1, y: 0}); break;
        case "ArrowRight": if (dir.x !== -1) setDir({x: 1, y: 0}); break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [dir, isPlaying]);

  // Game Loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;
    
    const move = setInterval(() => {
      setSnake(prev => {
        const newHead = { x: prev[0].x + dir.x, y: prev[0].y + dir.y };
        
        // Wall Collision
        if (newHead.x < 0 || newHead.x >= 25 || newHead.y < 0 || newHead.y >= 15) {
          setGameOver(true);
          return prev;
        }
        // Self Collision
        if (prev.some(s => s.x === newHead.x && s.y === newHead.y)) {
            setGameOver(true);
            return prev;
        }

        const newSnake = [newHead, ...prev];
        
        // Eat Food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 1);
          setFood({
            x: Math.floor(Math.random() * 25),
            y: Math.floor(Math.random() * 15)
          });
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    }, 150); // Speed

    return () => clearInterval(move);
  }, [dir, isPlaying, gameOver, food]);

  const startGame = () => {
    setSnake([{x: 10, y: 10}]);
    setDir({x: 1, y: 0});
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  return (
    <div className="relative w-full h-full bg-gray-900 grid grid-cols-[repeat(25,1fr)] grid-rows-[repeat(15,1fr)] p-4 gap-px border border-gray-800">
      
      {/* UI Overlays */}
      {!isPlaying && !gameOver && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60">
            <button onClick={startGame} className="px-6 py-2 bg-green-500 text-black font-mono font-bold hover:bg-green-400">
                START GAME
            </button>
        </div>
      )}
      
      {gameOver && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80">
            <h3 className="text-red-500 font-mono text-xl mb-2">GAME OVER</h3>
            <p className="text-white font-mono mb-4">Score: {score}</p>
            <button onClick={startGame} className="px-6 py-2 border border-green-500 text-green-500 font-mono text-xs hover:bg-green-500/20">
                TRY AGAIN
            </button>
        </div>
      )}

      {/* Score */}
      <div className="absolute top-2 right-4 text-xs font-mono text-white z-10 bg-black/50 px-2 rounded">
        Score: {score}
      </div>

      {/* Food */}
      <div 
        className="bg-red-500 rounded-sm shadow-[0_0_10px_red]"
        style={{ gridColumn: food.x + 1, gridRow: food.y + 1 }}
      />
      
      {/* Snake */}
      {snake.map((part, i) => (
        <div 
          key={i} 
          className={`${i === 0 ? "bg-green-400 z-10" : "bg-green-600"} rounded-sm border border-black`}
          style={{ gridColumn: part.x + 1, gridRow: part.y + 1 }}
        />
      ))}
    </div>
  );
};

const PlayableFlappy = () => {
    const [birdY, setBirdY] = useState(200);
    const [velocity, setVelocity] = useState(0);
    const [pipes, setPipes] = useState<{x: number, h: number}[]>([]);
    const [score, setScore] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);

    // Physics Loop
    useEffect(() => {
        let loop: NodeJS.Timeout;
        if (isPlaying && !gameOver) {
            loop = setInterval(() => {
                // Gravity
                setBirdY(y => y + velocity);
                setVelocity(v => v + 1.5); // Gravity strength

                // Move Pipes
                setPipes(current => {
                    const newPipes = current.map(p => ({...p, x: p.x - 5})).filter(p => p.x > -50);
                    
                    // Add new pipe
                    if (current.length === 0 || current[current.length - 1].x < 400) {
                        newPipes.push({ x: 600, h: Math.random() * 200 + 50 });
                    }
                    return newPipes;
                });

                // Collision
                if (birdY > 550 || birdY < -50) setGameOver(true);
            }, 24);
        }
        return () => clearInterval(loop);
    }, [isPlaying, gameOver, velocity, birdY]);

    // Collision Detection Logic for Pipes
    useEffect(() => {
        pipes.forEach(pipe => {
            // Bird is roughly 32x32px, located at 100px from left
            if (pipe.x < 130 && pipe.x > 70) {
                // Pipe Width is ~50px. Gap is ~150px
                if (birdY < pipe.h || birdY > pipe.h + 150) {
                    setGameOver(true);
                }
            }
            // Score
            if (pipe.x === 95) setScore(s => s + 1);
        });
    }, [pipes, birdY]);

    const jump = useCallback(() => {
        if (!isPlaying) return;
        setVelocity(-10);
    }, [isPlaying]);

    useEffect(() => {
        const handleSpace = (e: KeyboardEvent) => {
            if (e.code === "Space") {
                e.preventDefault(); // Stop scrolling
                jump();
            }
        };
        window.addEventListener("keydown", handleSpace);
        return () => window.removeEventListener("keydown", handleSpace);
    }, [jump]);

    const startGame = () => {
        setBirdY(200);
        setVelocity(0);
        setPipes([{ x: 600, h: 100 }]);
        setScore(0);
        setGameOver(false);
        setIsPlaying(true);
    };

    return (
        <div onClick={jump} className="relative w-full h-full bg-sky-900/20 overflow-hidden flex flex-col border border-gray-800 cursor-pointer select-none">
             
             {/* Overlays */}
             {!isPlaying && !gameOver && (
                <div className="absolute inset-0 z-30 flex items-center justify-center bg-black/60">
                    <button onClick={(e) => { e.stopPropagation(); startGame(); }} className="px-6 py-2 bg-yellow-500 text-black font-mono font-bold hover:bg-yellow-400">
                        START GAME
                    </button>
                </div>
             )}
             
             {gameOver && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/80">
                    <h3 className="text-red-500 font-mono text-xl mb-2">CRASHED</h3>
                    <p className="text-white font-mono mb-4">Score: {score}</p>
                    <button onClick={(e) => { e.stopPropagation(); startGame(); }} className="px-6 py-2 border border-yellow-500 text-yellow-500 font-mono text-xs hover:bg-yellow-500/20">
                        RESTART
                    </button>
                </div>
             )}

             <div className="absolute top-4 right-4 text-white font-mono font-bold z-20 text-xl drop-shadow-md">{score}</div>

             {/* Bird */}
             <div 
                className="absolute left-[100px] w-8 h-8 bg-yellow-400 rounded-sm border-2 border-black z-10"
                style={{ top: birdY, transform: `rotate(${velocity * 2}deg)` }}
             >
                 <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full" />
                 <div className="absolute top-3 right-[-4px] w-4 h-2 bg-orange-500 rounded-full" />
             </div>

             {/* Pipes */}
             {pipes.map((pipe, i) => (
                 <div key={i}>
                     {/* Top Pipe */}
                     <div 
                        className="absolute w-12 bg-green-600 border-x-4 border-green-800 border-b-4"
                        style={{ left: pipe.x, height: pipe.h, top: 0 }}
                     />
                     {/* Bottom Pipe (Gap 150px) */}
                     <div 
                        className="absolute w-12 bg-green-600 border-x-4 border-green-800 border-t-4"
                        style={{ left: pipe.x, top: pipe.h + 150, bottom: 0 }}
                     />
                 </div>
             ))}

             {/* Ground */}
             <div className="absolute bottom-0 w-full h-12 bg-green-900/80 border-t-4 border-green-700 z-20" />
        </div>
    );
};

// --- ABSTRACT SIMULATIONS (For Cyber Projects) ---

const FirewallDemo = () => {
  return (
    <div className="relative w-full h-full bg-black flex flex-col justify-center items-center overflow-hidden">
      <div className="absolute left-10 top-0 bottom-0 w-1 bg-gray-800" />
      <div className="absolute right-10 top-0 bottom-0 w-1 bg-gray-800" />
      
      <div className="z-10 w-4 h-full bg-green-900/30 border-x border-green-500/50 blur-[1px] flex flex-col items-center justify-center">
         <div className="text-[8px] font-mono text-green-500 -rotate-90 whitespace-nowrap">FIREWALL RULES ACTIVE</div>
      </div>

      {[...Array(5)].map((_, i) => (
         <motion.div
           key={i}
           initial={{ x: -200, opacity: 0 }}
           animate={{ x: 600, opacity: [0, 1, 1, 0] }}
           transition={{ repeat: Infinity, duration: 3, delay: i * 0.8, ease: "linear" }}
           className="absolute flex items-center gap-2"
           style={{ top: `${20 + (i * 15)}%` }}
         >
            <div className={`w-3 h-3 rounded-full ${i % 2 === 0 ? "bg-red-500 shadow-[0_0_10px_red]" : "bg-green-400 shadow-[0_0_10px_lime]"}`} />
            <span className="text-[10px] font-mono text-gray-500">
               {i % 2 === 0 ? "MALICIOUS [BLOCKED]" : "AUTHORIZED [PASS]"}
            </span>
         </motion.div>
      ))}
    </div>
  );
};

const ChatDemo = () => {
  return (
    <div className="w-full h-full bg-[#050505] p-6 font-mono text-sm relative overflow-hidden">
       <div className="absolute top-4 left-4 right-4 flex justify-between text-gray-600 border-b border-gray-800 pb-2">
          <span>Client: 192.168.1.5</span>
          <span className="text-green-500 animate-pulse">● Connected</span>
          <span>Peer: 192.168.1.9</span>
       </div>
       
       <div className="mt-8 space-y-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-start"
          >
             <span className="text-[10px] text-gray-500 mb-1">You (10:01 AM)</span>
             <div className="bg-green-900/20 border border-green-900 text-green-400 px-3 py-2 rounded-tr-lg rounded-br-lg rounded-bl-lg">
                Initiating Handshake... SYN sent.
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 }}
            className="flex flex-col items-end"
          >
             <span className="text-[10px] text-gray-500 mb-1">Peer (10:01 AM)</span>
             <div className="bg-blue-900/20 border border-blue-900 text-blue-400 px-3 py-2 rounded-tl-lg rounded-bl-lg rounded-br-lg">
                SYN-ACK Received. Tunnel Established.
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.5 }}
            className="flex justify-center mt-8"
          >
             <div className="px-4 py-1 bg-gray-800 text-xs text-gray-400 rounded-full">
                Encrypted Session Active (AES-256)
             </div>
          </motion.div>
       </div>
    </div>
  );
};

// --- DATA CONFIG ---

const files = [
  {
    name: "slugchat.py",
    icon: "🐍",
    type: "cyber",
    desc: "P2P Chat Protocol (Async I/O)",
    output: [
      "[SYSTEM] Binding socket to port 8000...",
      "[INFO] Listening for peers...",
      "[NET] Handshake SYN sent to 192.168.1.9",
      "[NET] Handshake SYN-ACK received",
      "[SECURE] AES-256 Tunnel Established."
    ],
    CodeView: ChatDemo,
    code: `import socket
import select

def start_server():
    server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    server_socket.bind(('0.0.0.0', 8000))
    server_socket.listen(5)
    
    print("[+] Rendezvous Server Online...")
    
    while True:
        client, addr = server_socket.accept()
        print(f"[+] New Peer: {addr}")
        # Handshake logic...`
  },
  {
    name: "firewall.py",
    icon: "🛡️",
    type: "cyber",
    desc: "SDN Stateful Firewall Rules",
    output: [
      "[SDN] Controller initialized.",
      "[Filter] Loading Policy: BLOCK port 23",
      "[ALERT] Packet Detected: TCP src=10.0.0.5 dst=23",
      "[ACTION] DROP (Rule #402 applied)",
      "[INFO] Traffic Normalized."
    ],
    CodeView: FirewallDemo,
    code: `from pox.core import core
import pox.openflow.libopenflow_01 as of

class Firewall (object):
    def _handle_PacketIn (self, event):
        packet = event.parsed
        tcp = packet.find('tcp')
        
        if tcp and tcp.dstport == 23:
            msg = of.ofp_flow_mod()
            msg.match = of.ofp_match.from_packet(packet)
            self.connection.send(msg)
            print("[BLOCKED] Telnet Traffic")`
  },
  {
    name: "flappy_bird.py",
    icon: "🐦",
    type: "game",
    desc: "Interactive Flappy Bird Clone. Press SPACE to Jump.",
    output: [
      "[INIT] Physics Engine Active...",
      "[INPUT] Spacebar Listener Attached",
      "[GAME] Rendering at 60 FPS",
      "[INFO] Click 'START GAME' to begin."
    ],
    CodeView: PlayableFlappy,
    code: `import pygame

def game_loop():
    bird_y = 300
    gravity = 0.25
    
    while True:
        for event in pygame.event.get():
            if event.key == pygame.K_SPACE:
                bird_vel = -5
        
        bird_y += bird_vel
        screen.blit(bird, (50, bird_y))
        pygame.display.update()`
  },
  {
    name: "snake.py",
    icon: "🍎",
    type: "game",
    desc: "Interactive Snake. Use ARROW KEYS to move.",
    output: [
      "[INIT] Grid 25x15 initialized",
      "[INPUT] Arrow Keys Listed Attached",
      "[GAME] Logic Active",
      "[INFO] Click 'START GAME' to begin."
    ],
    CodeView: PlayableSnake,
    code: `import pygame
import time
import random

# Initialize pygame
pygame.init()

# Define colors
WHITE = (255, 255, 255)
YELLOW = (255, 255, 102)
BLACK = (0, 0, 0)
RED = (213, 50, 80)
GREEN = (0, 255, 0)
BLUE = (50, 153, 213)

# Display dimensions
WIDTH = 600
HEIGHT = 400

# create display
dis = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption('Snake Game by Gemini')

clock = pygame.time.Clock()

# Snake block size and speed
BLOCK_SIZE = 10
SNAKE_SPEED = 15

# Fonts
font_style = pygame.font.SysFont("bahnschrift", 25)
score_font = pygame.font.SysFont("comicsansms", 35)

# Function to display score
def your_score(score):
    value = score_font.render("Your Score: " + str(score), True, YELLOW)
    dis.blit(value, [0, 0])

# Function to draw the snake
def our_snake(block_size, snake_list):
    for x in snake_list:
        pygame.draw.rect(dis, GREEN, [x[0], x[1], block_size, block_size])

# Function to display messages
def message(msg, color):
    mesg = font_style.render(msg, True, color)
    # Center the message
    text_rect = mesg.get_rect(center=(WIDTH/2, HEIGHT/2))
    dis.blit(mesg, text_rect)

# Main game loop
def gameLoop():
    game_over = False
    game_close = False

    # Starting position
    x1 = WIDTH / 2
    y1 = HEIGHT / 2

    # Change in position
    x1_change = 0
    y1_change = 0

    snake_List = []
    Length_of_snake = 1

    # Spawn food at a random location
    foodx = round(random.randrange(0, WIDTH - BLOCK_SIZE) / 10.0) * 10.0
    foody = round(random.randrange(0, HEIGHT - BLOCK_SIZE) / 10.0) * 10.0

    while not game_over:

        while game_close == True:
            dis.fill(BLACK)
            message("You Lost! Press C-Play Again or Q-Quit", RED)
            your_score(Length_of_snake - 1)
            pygame.display.update()

            # Check for key presses to restart or quit
            for event in pygame.event.get():
                if event.type == pygame.KEYDOWN:
                    if event.key == pygame.K_q:
                        game_over = True
                        game_close = False
                    if event.key == pygame.K_c:
                        gameLoop()

        # Event handling
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                game_over = True
            if event.type == pygame.KEYDOWN:
                if event.key == pygame.K_LEFT:
                    x1_change = -BLOCK_SIZE
                    y1_change = 0
                elif event.key == pygame.K_RIGHT:
                    x1_change = BLOCK_SIZE
                    y1_change = 0
                elif event.key == pygame.K_UP:
                    y1_change = -BLOCK_SIZE
                    x1_change = 0
                elif event.key == pygame.K_DOWN:
                    y1_change = BLOCK_SIZE
                    x1_change = 0

        # Check for boundary collision
        if x1 >= WIDTH or x1 < 0 or y1 >= HEIGHT or y1 < 0:
            game_close = True
        
        # Update snake position
        x1 += x1_change
        y1 += y1_change
        dis.fill(BLACK)
        
        # Draw food
        pygame.draw.rect(dis, BLUE, [foodx, foody, BLOCK_SIZE, BLOCK_SIZE])
        
        # Update snake body
        snake_Head = []
        snake_Head.append(x1)
        snake_Head.append(y1)
        snake_List.append(snake_Head)
        
        # Maintain snake length
        if len(snake_List) > Length_of_snake:
            del snake_List[0]

        # Check for self collision
        for x in snake_List[:-1]:
            if x == snake_Head:
                game_close = True

        our_snake(BLOCK_SIZE, snake_List)
        your_score(Length_of_snake - 1)

        pygame.display.update()

        # Check if food is eaten
        if x1 == foodx and y1 == foody:
            foodx = round(random.randrange(0, WIDTH - BLOCK_SIZE) / 10.0) * 10.0
            foody = round(random.randrange(0, HEIGHT - BLOCK_SIZE) / 10.0) * 10.0
            Length_of_snake += 1

        clock.tick(SNAKE_SPEED)

    pygame.quit()
    quit()

# Start the game
gameLoop()`
  }
];

export default function CodeVault() {
  const [activeFile, setActiveFile] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Syntax Highlighter
  const highlightLine = (line: string) => {
    return line
      .replace(/\b(def|class|import|from|return|if|else|while|for|in|pass|with|try|except|round|del|quit)\b/g, '<span class="text-purple-400">$1</span>')
      .replace(/\b(print|socket|select|GPIO|self|True|False|None|pygame|random|time|dis|clock|len|range)\b/g, '<span class="text-yellow-400">$1</span>')
      .replace(/(".*?"|'.*?')/g, '<span class="text-green-400">$1</span>')
      .replace(/(#.*)/g, '<span class="text-gray-500">$1</span>');
  };

  const handleRun = () => {
    if (isRunning) {
        setIsRunning(false); // Stop if clicked again
        return;
    }
    
    setIsRunning(true);
    setTerminalLogs([]);
    let step = 0;
    
    const interval = setInterval(() => {
      if (step >= files[activeFile].output.length) {
        clearInterval(interval);
        return;
      }
      setTerminalLogs(prev => [...prev, files[activeFile].output[step]]);
      step++;
      
      if (terminalRef.current) {
        terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      }
    }, 500);
  };

  const ActiveSimulation = files[activeFile].CodeView;

  return (
    <div className="w-full max-w-5xl mx-auto mb-32">
      <div className="flex items-center gap-4 mb-8">
        <h3 className="text-xl font-mono uppercase tracking-widest text-gray-400">
          Source_Code // Vault
        </h3>
        <div className="h-px flex-1 bg-gray-800" />
      </div>

      <div className="bg-[#0D0D0D] border border-gray-800 rounded-lg overflow-hidden shadow-2xl flex flex-col md:flex-row h-[600px]">
        
        {/* SIDEBAR */}
        <div className="w-full md:w-64 bg-[#111] border-r border-gray-800 flex flex-col shrink-0">
          <div className="p-3 text-xs font-mono uppercase text-gray-500 tracking-wider">Explorer</div>
          <div className="flex-1 overflow-y-auto">
            {/* Cyber Projects */}
            <div className="px-4 py-2 text-xs font-bold text-blue-400 uppercase mt-2">Cyber_Ops</div>
            {files.filter(f => f.type === 'cyber').map((file) => {
               const idx = files.indexOf(file);
               return (
                <button
                  key={file.name}
                  onClick={() => { setActiveFile(idx); setIsRunning(false); setTerminalLogs([]); }}
                  className={`w-full text-left px-4 py-2 text-xs font-mono flex items-center gap-2 hover:bg-[#1f1f1f] transition-colors ${
                    activeFile === idx ? "bg-[#1f1f1f] text-green-400 border-l-2 border-green-500" : "text-gray-400 border-l-2 border-transparent"
                  }`}
                >
                  <span>{file.icon}</span>
                  {file.name}
                </button>
               );
            })}

            {/* Games */}
            <div className="px-4 py-2 mt-4 text-xs font-bold text-orange-400 uppercase">Legacy_Games</div>
            {files.filter(f => f.type === 'game').map((file) => {
               const idx = files.indexOf(file);
               return (
                <button
                  key={file.name}
                  onClick={() => { setActiveFile(idx); setIsRunning(false); setTerminalLogs([]); }}
                  className={`w-full text-left px-4 py-2 text-xs font-mono flex items-center gap-2 hover:bg-[#1f1f1f] transition-colors ${
                    activeFile === idx ? "bg-[#1f1f1f] text-green-400 border-l-2 border-green-500" : "text-gray-400 border-l-2 border-transparent"
                  }`}
                >
                  <span>{file.icon}</span>
                  {file.name}
                </button>
               );
            })}
          </div>
        </div>

        {/* MAIN AREA */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#0D0D0D]">
            {/* Header */}
            <div className="flex items-center justify-between bg-[#111] border-b border-gray-800 px-4 h-12 shrink-0">
                <div className="flex items-center gap-2 text-xs font-mono text-gray-300">
                    <span>{files[activeFile].icon}</span>
                    <span>{files[activeFile].name}</span>
                </div>
                <button 
                    onClick={handleRun}
                    className={`flex items-center gap-2 px-4 py-1.5 text-[10px] font-mono uppercase tracking-widest rounded border transition-all ${
                        isRunning 
                        ? "bg-red-900/20 text-red-500 border-red-900/50 hover:bg-red-900/40" 
                        : "bg-green-900/20 text-green-500 border-green-900/50 hover:bg-green-900/40"
                    }`}
                >
                   <div className={`w-2 h-2 rounded-full ${isRunning ? "bg-red-500 animate-pulse" : "bg-green-500"}`} />
                   {isRunning ? "Stop" : "Run Simulation"}
                </button>
            </div>

            {/* Content Area: Code vs Animation */}
            <div className="flex-1 relative overflow-hidden">
                <AnimatePresence mode="wait">
                    {!isRunning ? (
                        <motion.div
                            key="code"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 p-6 overflow-auto custom-scrollbar"
                        >
                            <p className="text-gray-500 font-mono text-xs mb-4 italic"># {files[activeFile].desc}</p>
                            <pre className="font-mono text-sm leading-relaxed">
                                <code className="text-gray-300">
                                    {files[activeFile].code.split('\n').map((line, i) => (
                                    <div key={i} className="table-row">
                                        <span className="table-cell text-gray-700 select-none pr-6 text-right w-8 opacity-50">{i + 1}</span>
                                        <span className="table-cell" dangerouslySetInnerHTML={{ __html: highlightLine(line) }} />
                                    </div>
                                    ))}
                                </code>
                            </pre>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="sim"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            className="absolute inset-0 bg-[#050505]"
                        >
                            <ActiveSimulation />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Terminal Panel */}
            <div className="h-32 bg-[#0a0a0a] border-t border-gray-800 flex flex-col shrink-0">
                <div className="px-4 py-1 bg-[#111] text-[10px] text-gray-500 font-mono uppercase flex justify-between">
                    <span>Terminal / Output</span>
                    <span>{isRunning ? "● Active" : "○ Idle"}</span>
                </div>
                <div ref={terminalRef} className="flex-1 p-3 font-mono text-xs overflow-y-auto custom-scrollbar space-y-1">
                    {terminalLogs.length === 0 && !isRunning && (
                        <span className="text-gray-600 italic">Ready to compile...</span>
                    )}
                    {terminalLogs.map((log, i) => (
                        <div key={i} className="text-gray-300 animate-in fade-in slide-in-from-left-2 duration-300">
                            <span className="text-green-500 mr-2">➜</span>
                            {log}
                        </div>
                    ))}
                    {isRunning && <div className="w-2 h-4 bg-green-500 animate-pulse inline-block ml-2" />}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}