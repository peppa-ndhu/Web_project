<html>
    <head>
        <meta charset="utf-8"/>
        <title>小怪物下樓梯</title>
        <link rel="stylesheet" href="game.css"/>
    </head>
    <body bgcolor="#F0F0F0">
        <div id="left">
            <form action="http://127.0.0.1/project/game.php"><input type = "hidden" name = "bestScore" id = "getScore" value = "0"></form>
            <?php
                $userWho = $_COOKIE["userId"];
                $score = $_GET["bestScore"];
                $srv = "127.0.0.1:3307"; $usr = "root"; $pw = ""; $db = "game";
                $conn = new mysqli($srv,$usr,$pw,$db);
                if($conn->connect_error) { echo "Error!"; }
                else{
                    $sql = "SELECT name, score FROM user WHERE id = '$userWho'";
                    $data = $conn->query($sql);
                    $r = $data->fetch_assoc();
                    $userName = $r["name"];
                    $dataScore = $r["score"];
                    echo "<div id='name' style='font-size: 20px;'>".$userName."</div>";
                    echo "<div id='bestScore'>✨best score: $dataScore</div>";
                    if($score > settype($r, "integer")){
                        $sql = "UPDATE user SET score = '$score' WHERE id = '$userWho'";
                        $conn->query($sql);
                    }
                }
            ?>
        </div>
        <div id="right"><a href='http://127.0.0.1/project/welcome.html'>登出</a></div>
        <div id="center">
            <div id="score-display">score: <span id="score-count">0</span></div>
            <div id="life-display">life: <span id="life-count">5</span></div>
            <div id="level-display">level: <span id="level-count">1</span></div>
            <div id="main">
                <center><img id="player" src="pic/red_stand.png" alt="player"></center>
            </div>
        </div>
        <script src="game.js"></script>
    </body>
</html>