# Game Rules & Implementation Guide

## 🕵️ Spy Catch

### Overview
A social deduction game where players must identify the spy among them.

### Setup
- **Players**: 3-10
- **Duration**: 10-15 minutes
- **Roles**: 
  - 1 Spy (doesn't know the location)
  - All others are Innocents (know the location)

### Game Flow

#### Phase 1: Role Assignment (30 seconds)
1. System randomly assigns roles
2. Each player privately views their role on their device
3. Innocents see the secret location
4. Spy sees nothing (must figure it out)

**Locations List** (randomly chosen):
- Beach, Casino, Hospital, School, Restaurant, Airport, 
  Bank, Library, Theater, Museum, Gym, Office, Park, etc.

#### Phase 2: Discussion (3 minutes)
1. Players take turns asking each other questions
2. Questions should relate to the location
3. Players must answer without being too obvious
4. Spy must blend in without knowing the location
5. Timer counts down

**Example Questions**:
- "What do you usually wear here?"
- "What's the temperature like?"
- "How often do you visit this place?"
- "What sounds do you hear?"

#### Phase 3: Voting (30 seconds)
1. Each player votes for who they think is the spy
2. Cannot vote for themselves
3. Submit votes simultaneously

#### Phase 4: Results
1. Count votes
2. Player with most votes is accused
3. Reveal roles:
   - **Innocents Win**: If spy is caught
   - **Spy Wins**: If an innocent is accused OR spy correctly guesses location

### Implementation Details

**State Management**:
\`\`\`typescript
interface GameState {
  phase: 'role-reveal' | 'discussion' | 'voting' | 'results'
  location: string
  players: Player[]
  votes: Record<string, string>
  startTime: number
}
\`\`\`

**Role Assignment Algorithm**:
\`\`\`typescript
function assignRoles(players: Player[]): Player[] {
  const spyIndex = Math.floor(Math.random() * players.length)
  return players.map((p, i) => ({
    ...p,
    role: i === spyIndex ? 'spy' : 'innocent'
  }))
}
\`\`\`

---

## 👮 Police & Thief

### Overview
Police try to catch the thief through questioning and deduction.

### Setup
- **Players**: 4-12
- **Duration**: 15-20 minutes
- **Roles**:
  - 1-2 Thieves
  - 1-2 Police
  - Rest are Civilians

### Game Flow

#### Phase 1: Night (Role Assignment)
- Thieves see each other
- Police see each other
- Civilians see nothing

#### Phase 2: Crime Scene (1 minute)
- A crime is announced (randomly selected)
- Location, time, method displayed to all
- Thieves must create alibi

#### Phase 3: Investigation (3 minutes)
- Police question players
- Each player provides alibi
- Thieves must coordinate lies

#### Phase 4: Accusation
- Police make their accusation
- If correct: Police win
- If wrong: Thieves win

---

## 🧠 Trivia Challenge

### Overview
Fast-paced trivia with real-time scoring.

### Setup
- **Players**: 2-20
- **Duration**: 10-15 minutes
- **Rounds**: 10-15 questions

### Game Flow

#### Each Round (30 seconds):
1. Question displayed on all screens
2. 4 multiple choice options
3. Players select answer on their device
4. Points awarded:
   - Correct + Fast: 1000 points
   - Correct + Medium: 700 points
   - Correct + Slow: 500 points
   - Incorrect: 0 points

#### Between Rounds:
- Show correct answer
- Display current standings
- Animate score changes

#### Final Results:
- Podium display (top 3)
- Complete leaderboard

### Categories
- General Knowledge
- Pop Culture
- Science & Nature
- History
- Geography
- Sports
- Movies & TV

---

## 🎨 Pictionary

### Overview
Draw and guess game for creative minds.

### Setup
- **Players**: 3-12
- **Duration**: 15-20 minutes
- **Teams**: 2 teams (auto-balanced)

### Game Flow

#### Each Round (60-90 seconds):
1. One player becomes the artist
2. Artist receives secret word
3. Artist draws on canvas
4. Team members guess in chat
5. First correct guess wins points
6. Rotate artists

#### Drawing Tools:
- Pencil (thin, medium, thick)
- Eraser
- Color palette (8 colors)
- Clear canvas
- Undo

#### Word Categories:
- Easy (1 point): Common objects
- Medium (2 points): Activities, concepts
- Hard (3 points): Abstract ideas, phrases

---

## 🎭 Truth or Dare

### Overview
Classic party game with preset challenges.

### Setup
- **Players**: 3-10
- **Duration**: 10-30 minutes
- **Cards**: 200+ truths and dares

### Game Flow

#### Each Turn:
1. Player chooses Truth or Dare
2. Card is revealed
3. Player must complete or skip
4. If skip: Penalty (sits out next turn or loses points)

#### Card Types:
**Truth Questions**:
- Personal (mild)
- Embarrassing (medium)
- Deep (intense)

**Dare Challenges**:
- Physical (mild)
- Performance (medium)
- Social (intense)

#### Customization:
- Filter intensity level
- Add custom truths/dares
- Vote to skip inappropriate content

---

## 🐺 Mafia / Werewolf

### Overview
Classic social deduction with day/night cycles.

### Setup
- **Players**: 6-20
- **Duration**: 20-40 minutes
- **Roles**:
  - Mafia (2-4 depending on player count)
  - Doctor (1)
  - Detective (1)
  - Civilians (rest)

### Game Flow

#### Night Phase (2 minutes):
1. **Mafia Wake**: Choose victim
2. **Doctor Wake**: Choose to save someone
3. **Detective Wake**: Investigate one player

#### Day Phase (3 minutes):
1. Announce who died (if anyone)
2. Discussion and accusations
3. Vote to eliminate someone

#### Repeat Until:
- All mafia eliminated (Civilians win)
- Mafia equals civilians (Mafia wins)

### Role Abilities

**Mafia**:
- See other mafia members
- Vote together to kill each night
- Must blend in during day

**Doctor**:
- Save one person per night
- Can save themselves once
- Don't know who mafia targets

**Detective**:
- Investigate one player per night
- Learn if they're mafia or not
- Must stay hidden

**Civilians**:
- No special abilities
- Use deduction during day phase
- Vote to eliminate suspects

---

## 🎮 General Implementation Notes

### WebSocket Events
\`\`\`typescript
// Client -> Server
'join-room'
'leave-room'
'player-ready'
'submit-vote'
'send-action'
'chat-message'

// Server -> Client
'player-joined'
'player-left'
'game-started'
'phase-changed'
'timer-update'
'game-ended'
\`\`\`

### State Synchronization
- Server is source of truth
- Optimistic UI updates
- Rollback on conflict
- Reconnection handling

### Security
- Validate all client inputs
- Server-side role assignment
- Encrypted role data
- Rate limiting on actions
- Anti-cheat measures

### Mobile Optimizations
- Haptic feedback on actions
- Keep screen awake during game
- Background reconnection
- Low bandwidth mode
- Offline queue for actions
