export type KeyboardEventKey =

  | "Alt"
  | "AltGraph"
  | "CapsLock"
  | "Control"
  | "Fn"
  | "FnLock"
  | "Hyper"
  | "Meta"
  | "NumLock"
  | "ScrollLock"
  | "Shift"
  | "Super"
  | "Symbol"
  | "SymbolLock"


  | " "
  | "Enter"
  | "Tab"


  | "ArrowDown"
  | "ArrowLeft"
  | "ArrowRight"
  | "ArrowUp"
  | "End"
  | "Home"
  | "PageDown"
  | "PageUp"


  | "Backspace"
  | "Clear"
  | "Copy"
  | "CrSel"
  | "Cut"
  | "Delete"
  | "EraseEof"
  | "ExSel"
  | "Insert"
  | "Paste"
  | "Redo"
  | "Undo"


  | "Accept"
  | "Again"
  | "Attn"
  | "Cancel"
  | "ContextMenu"
  | "Escape"
  | "Execute"
  | "Find"
  | "Finish"
  | "Help"
  | "Pause"
  | "Play"
  | "Props"
  | "Select"
  | "ZoomIn"
  | "ZoomOut"

  | "BrightnessDown"
  | "BrightnessUp"
  | "Eject"
  | "LogOff"
  | "Power"
  | "PowerOff"
  | "PrintScreen"
  | "Hibernate"
  | "Standby"
  | "WakeUp"


  | "AllCandidates"
  | "Alphanumeric"
  | "CodeInput"
  | "Compose"
  | "Convert"
  | "Dead"
  | "FinalMode"
  | "GroupFirst"
  | "GroupLast"
  | "GroupNext"
  | "GroupPrevious"
  | "ModeChange"
  | "NextCandidate"
  | "NonConvert"
  | "PreviousCandidate"
  | "Process"


  | "F1" | "F2" | "F3" | "F4" | "F5" | "F6" | "F7" | "F8" | "F9" | "F10" | "F11" | "F12"
  | "F13" | "F14" | "F15" | "F16" | "F17" | "F18" | "F19" | "F20" | "F21" | "F22" | "F23" | "F24"


  | "MediaPlayPause"
  | "MediaStop"
  | "MediaTrackNext"
  | "MediaTrackPrevious"
  | "AudioBalanceLeft"
  | "AudioBalanceRight"
  | "AudioBaseDown"
  | "AudioBaseUp"
  | "AudioVolumeDown"
  | "AudioVolumeUp"
  | "AudioVolumeMute"
  | "MicrophoneToggle"
  | "MicrophoneVolumeUp"
  | "MicrophoneVolumeDown"


  | "BrowserBack"
  | "BrowserFavorites"
  | "BrowserForward"
  | "BrowserHome"
  | "BrowserRefresh"
  | "BrowserSearch"
  | "BrowserStop"


  | "Decimal"
  | "Key11"
  | "Key12"
  | "Multiply"
  | "Add"
  | "Subtract"
  | "Divide"
  | "Separator"


  | "!"
  | "\""
  | "#"
  | "$"
  | "%"
  | "&"
  | "'"
  | "("
  | ")"
  | "*"
  | "+"
  | ","
  | "-"
  | "."
  | "/"
  | ":"
  | ";"
  | "<"
  | "="
  | ">"
  | "?"
  | "@"
  | "["
  | "\\"
  | "]"
  | "^"
  | "_"
  | "`"
  | "{"
  | "|"
  | "}"
  | "~"


  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"


  | "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I" | "J"
  | "K" | "L" | "M" | "N" | "O" | "P" | "Q" | "R" | "S" | "T"
  | "U" | "V" | "W" | "X" | "Y" | "Z"


  | "IntlBackslash"
  | "IntlRo"
  | "IntlYen"


  | "KanaMode"
  | "KanjiMode"
  | "Hankaku"
  | "Hiragana"
  | "HiraganaKatakana"
  | "Katakana"
  | "Zenkaku"
  | "ZenkakuHankaku"


  | "Soft1"
  | "Soft2"
  | "Soft3"
  | "Soft4"


  | "Unidentified";

export type Modifier = "Ctrl" | "Shift" | "Alt" | "Meta";



export type Mod1 =
  | "Ctrl"
  | "Shift"
  | "Alt"
  | "Meta";

export type Mod2 =
  | "Ctrl+Shift"
  | "Ctrl+Alt"
  | "Ctrl+Meta"
  | "Shift+Alt"
  | "Shift+Meta"
  | "Alt+Meta";

export type Mod3 =
  | "Ctrl+Shift+Alt"
  | "Ctrl+Shift+Meta"
  | "Ctrl+Alt+Meta"
  | "Shift+Alt+Meta";

export type Mod4 =
  | "Ctrl+Shift+Alt+Meta";

export type ShortcutString =
  | `${KeyboardEventKey}`
  | `${Mod1}+${KeyboardEventKey}`
  | `${Mod2}+${KeyboardEventKey}`
  | `${Mod3}+${KeyboardEventKey}`
  | `${Mod4}+${KeyboardEventKey}`;

export type ShortcutHandler = (ev: KeyboardEvent) => unknown | Promise<unknown>;

export type ShortcutHandlers = Partial<Record<ShortcutString, ShortcutHandler>>;
