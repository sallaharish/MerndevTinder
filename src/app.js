const express = require('express');
const app = express();
app.use((req, res, next) => {
    res.send("hello world");
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
}
);

module.exports = app;