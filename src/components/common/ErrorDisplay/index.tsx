import { IApiErrorResponse } from '@/models/IApiErrorResponse';
import './styles.scss';
import { dateUtil } from '@/utils/dateUtil';

export default function ErrorDisplay({ error }: { error: IApiErrorResponse | null }) {
    if (!error) return null;
    console.log('Error: ', error);
    const { status, error: errorType, message, path, timestamp } = error;
    return (
        <div className="error-container">
            <h3 className="error-header">
                Error {status}: {errorType}
            </h3>
            <p>
                <strong>Message:</strong> {message}
            </p>
            <p>
                <strong>Path:</strong> {path}
            </p>
            <p>
                <strong>Time:</strong> {dateUtil().formatDate(timestamp.toLocaleString())}
            </p>
        </div>
    );
}
