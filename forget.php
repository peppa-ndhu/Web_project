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
    $sql = "SELECT account FROM user WHERE account = '$account'";
    $data = $conn->query($sql);
    if($data->num_rows>0){
        $passwordHash = password_hash($password, PASSWORD_DEFAULT);
        $sql = "UPDATE user SET password = '$passwordHash' WHERE account = '$account'";
        if($conn->query($sql)===TRUE){
            header("Location: http://127.0.0.1/project/login.html");
            exit();
        }
        else{ echo "Error!"; }
    }
    else{
        echo "<center>";
        echo "帳號不存在，請前往註冊！<br>";
        echo "<a href='http://127.0.0.1/project/signup.html'>前往註冊</a><br>";
        echo "</center>";
        exit();
    }
}
?>
</body></html>