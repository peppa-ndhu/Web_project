<html>
<head>
    <meta charset="utf-8"/>
    <title>註冊處理中</title>
</head>
<body>
<?php
$name = $_GET["name"]; $account = $_GET["account"]; $password = $_GET["password"];
$srv = "127.0.0.1:3307"; $usr = "root"; $pw = ""; $db = "game";
$conn = new mysqli($srv,$usr,$pw,$db);
if($conn->connect_error) { echo "Error!"; }
else{
    $sql = "SELECT account FROM user WHERE account = '$account'";
    $data = $conn->query($sql);
    if($data->num_rows>0){
        echo "<center>";
        echo "帳號已存在，請重新註冊一次或直接登入<br>";
        echo "<a href='http://127.0.0.1/project/signup.html'>返回註冊</a><br>";
        echo "<a href='http://127.0.0.1/project/login.html'>登入</a>";
        echo "</center>";
        exit();
    }
    else{
        $sql = "SELECT name FROM user WHERE name = '$name'";
        $data = $conn->query($sql);
        if($data->num_rows>0){
            echo "<center>";
            echo "遊戲暱稱已存在，請重新註冊一次<br>";
            echo "<a href='http://127.0.0.1/project/signup.html'>返回註冊</a>";
            echo "</center>";
            exit();
        }
    }
    $sql = "INSERT INTO user (name,account,password) VALUES (?,?,?)";
    $stmt = $conn->prepare($sql);
    $passwordHash = password_hash($password, PASSWORD_DEFAULT);
    $stmt->bind_param("sss", $name, $account, $passwordHash);
    // echo $passwordHash;
    if($stmt->execute()){
        header("Location: http://127.0.0.1/project/login.html");
        exit();
    }
    else{ echo "Error：" . $stmt->error; }
}
?>
</body></html>