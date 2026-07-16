const app = express()
const db = require('./db');

require('dotenv').config();

const app = express();

app.use(express.json());