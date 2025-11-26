Advanced reciepe sharing Api
This directory contains middleware functions for the Advanced Recipe Sharing API. Middleware functions are used to process requests and responses in the application, providing functionalities such as authentication, logging, error handling, and more.   
Each middleware function is defined in its own file, allowing for modular and reusable code. The middleware functions can be easily integrated into the routing logic of the API to enhance its capabilities and ensure smooth operation.
Available Middleware Functions  
1. Authentication Middleware (`authMiddleware.js`):  
   This middleware verifies the authenticity of incoming requests by checking for valid authentication tokens. It ensures that only authorized users can access protected routes.       
2. Logging Middleware (`loggingMiddleware.js`):
    This middleware logs details of incoming requests and outgoing responses, including timestamps, request methods, URLs, and response statuses. It helps in monitoring and debugging the application. 
3. Error Handling Middleware (`errorHandlingMiddleware.js`):
    This middleware captures and handles errors that occur during request processing. It sends appropriate error responses to the client and logs error details for further analysis.
4. Rate Limiting Middleware (`rateLimitingMiddleware.js`):
    This middleware limits the number of requests a client can make to the API within a specified time
    frame. It helps prevent abuse and ensures fair usage of the API resources.  
5. CORS Middleware (`corsMiddleware.js`):
    This middleware enables Cross-Origin Resource Sharing (CORS) for the API, allowing it to handle requests from different origins securely. It sets the necessary headers to control access to the API resources.
Usage           
To use the middleware functions in your Advanced Recipe Sharing API, you can import them into your routing files and apply them to specific routes or globally to all routes. For example:  
```javascript   
const express = require('express');
const app = express();      
const authMiddleware = require('./middlewares/authMiddleware');
const loggingMiddleware = require('./middlewares/loggingMiddleware');   
const errorHandlingMiddleware = require('./middlewares/errorHandlingMiddleware');   
const rateLimitingMiddleware = require('./middlewares/rateLimitingMiddleware'); 
const corsMiddleware = require('./middlewares/corsMiddleware'); 
// Apply middleware globally    
app.use(loggingMiddleware); 
app.use(corsMiddleware);    
app.use(rateLimitingMiddleware);    
// Apply authentication middleware to protected routes      
app.use('/api/protected', authMiddleware);  
// Apply error handling middleware  
app.use(errorHandlingMiddleware);  
```
This setup ensures that all incoming requests are logged, CORS is handled, rate limiting is enforced, and protected routes require authentication. Any errors that occur during request processing will be captured and handled appropriately.
# Advanced Recipe Sharing API Middleware    
This directory contains middleware functions for the Advanced Recipe Sharing API. Middleware functions are used to process requests and responses in the application, providing functionalities such as authentication, logging, error handling, and more.                  
Each middleware function is defined in its own file, allowing for modular and reusable code. The middleware functions can be easily integrated into the routing logic of the API to enhance its capabilities and ensure smooth operation.
Available Middleware Functions  
1. Authentication Middleware (`authMiddleware.js`):  
   This middleware verifies the authenticity of incoming requests by checking for valid authentication tokens. It ensures that only authorized users can access protected routes.
2. Logging Middleware (`loggingMiddleware.js`):
    This middleware logs details of incoming requests and outgoing responses, including timestamps, request methods, URLs, and response statuses. It helps in monitoring and debugging the application.
3. Error Handling Middleware (`errorHandlingMiddleware.js`):
    This middleware captures and handles errors that occur during request processing. It sends appropriate error responses to the client and logs error details for further analysis.   
4. Rate Limiting Middleware (`rateLimitingMiddleware.js`):  
    This middleware limits the number of requests a client can make to the API within a specified time frame. It helps prevent abuse and ensures fair usage of the API resources.
5. CORS Middleware (`corsMiddleware.js`):   
    This middleware enables Cross-Origin Resource Sharing (CORS) for the API, allowing it to handle requests from different origins securely. It sets the necessary headers to control access to the API resources. 
Usage   
To use the middleware functions in your Advanced Recipe Sharing API, you can import them into your routing files and apply them to specific routes or globally to all routes. For example:  
```javascript   
const express = require('express'); 
const app = express();    
const authMiddleware = require('./middlewares/authMiddleware');         
const loggingMiddleware = require('./middlewares/loggingMiddleware');       
const errorHandlingMiddleware = require('./middlewares/errorHandlingMiddleware');   
const rateLimitingMiddleware = require('./middlewares/rateLimitingMiddleware');
const corsMiddleware = require('./middlewares/corsMiddleware'); 
// Apply middleware globally    
app.use(loggingMiddleware);
app.use(corsMiddleware);    
app.use(rateLimitingMiddleware);        
// Apply authentication middleware to protected routes  
app.use('/api/protected', authMiddleware);  
// Apply error handling middleware      

app.use(errorHandlingMiddleware);  
```             
This setup ensures that all incoming requests are logged, CORS is handled, rate limiting is enforced, and protected routes require authentication. Any errors that occur during request processing will be captured and handled appropriately.  
# Advanced Recipe Sharing API Middleware
This directory contains middleware functions for the Advanced Recipe Sharing API. Middleware functions are used to process requests and responses in the application, providing functionalities such as authentication, logging, error handling, and more.                          

