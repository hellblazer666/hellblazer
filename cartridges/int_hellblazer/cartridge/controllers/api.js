exports.getData = function (req, res) {
    res.json({ message: 'GET request received' });
};

exports.postData = function (req, res) {
    res.json({ message: 'POST request received', data: req.body });
};

exports.putData = function (req, res) {
    res.json({ message: 'PUT request received', data: req.body });
};

exports.deleteData = function (req, res) {
    res.json({ message: 'DELETE request received' });
};