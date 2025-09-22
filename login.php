<html>
<head>
    <meta charset="utf-8"/>
    <title>註冊處理中</title>
</head>
<body>
<?php
$account = $_GET["account"]; $password = $_GET["password"];
$srv = "127.0.0.1:3307"; $usr = "root"; $pw = ""; $db = "game";
$conn = new mysqli($srv,$usr,$pw,$db);
if($conn->connect_error) { echo "Error!"; }
else{
    $sql = "SELECT id, account, password FROM user WHERE account = '$account'";
    $data = $conn->query($sql);
    if($data->num_rows>0){
        $r = $data->fetch_assoc();
        if(password_verify($password, $r["password"])){
            setcookie("userId",$r["id"]);
            header("Location: http://127.0.0.1/project/game.php");
            exit();
        }
        else{
            echo "<center>";
            echo "登入失敗，請重新登入！<br>";
            echo "<a href='http://127.0.0.1/project/login.html'>重新登入</a><br>";
            echo "<a href='http://127.0.0.1/project/forget.html'>忘記密碼</a>";
            echo "</center>";
            exit();
        }
    }
    else{
        echo "<center>";
        echo "帳號不存在，請前往註冊或重新登入！<br>";
        echo "<a href='http://127.0.0.1/project/signup.html'>前往註冊</a><br>";
        echo "<a href='http://127.0.0.1/project/login.html'>重新登入</a>";
        echo "</center>";
        exit();
    }
}
?>
</body></html>