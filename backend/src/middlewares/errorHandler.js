// Custom error name : status
const customErrorList = {
  InvalidID: {
    status: 404,
    message: "Page not found: Bookmark ID is invalid",
  },
  DuplicateFolderEntry: {
    status: 409,
    message: "A folder of the same name is present",
  },
  DuplicateURL: {
    status: 409,
    message: "A bookmark with same url is already present",
  },
  DuplicateUser: {
    status: 409,
    message: "A user with the same email already exists",
  },
  UserNotFound: {
    //TODO: CHeck if this status is valid for this error
    status: 409,
    message: "Email not found",
  },
  IncorrectPassword: {
    status: 409,
    message: "Incorrect Password",
  },
  InvalidModel: {
    status: 500,
    message: "Invalid Model Error",
  },
  NoToken: {
    status: 401,
    message: "No token present",
  },
  InvalidToken: {
    //TODO: CHeck status codee
    status: 401,
    message: "Invalid Token",
  },
};

const errorHandler = (err, _, res, next) => {
  if (err.name == "Error") {
    const customError = customErrorList[err.message];
    res.status(customError.status).json(customError.message);
  }

  if (err.name == "SyntaxError") {
    res.status(400).json({ message: "Bad json sent" });
  }

  if (err.name == "ValidationError") {
    res.status(400).json({ message: err.message });
  }

  switch (err.status) {
    case 404:
      res.status(err.status).json({ message: "Address Not Found" });
      break;
    case 500:
      res.status(500).json({ message: "Internal Server Error" });

    default:
      return next(err);
  }
};

export default errorHandler;
