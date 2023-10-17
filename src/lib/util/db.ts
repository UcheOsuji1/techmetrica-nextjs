/* import mongoose, { ConnectOptions } from 'mongoose';
import { serverLogger as logger } from './logger';

export default async function connectDB(mongoURI: string): Promise<void> {
    await mongoose
        .connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        } as ConnectOptions)
        .then(() => {
            logger.info('MongoDB Connection: SUCCESSFUL');
        })
        .catch((error) => {
            logger.error('MongoDB Connection: FAILED\n\tError:', error);
        });
}
 */
