#!/bin/bash

# TaxFil Server Management Script

COMMAND=$1
TARGET=$2

function usage() {
    echo "Usage: ./run.sh [start|stop|restart] [backend|frontend|all]"
    echo "Examples:"
    echo "  ./run.sh start all        # Starts both frontend and backend"
    echo "  ./run.sh restart backend  # Restarts only the backend"
    echo "  ./run.sh stop frontend    # Stops the frontend"
    exit 1
}

function stop_backend() {
    echo "Stopping Backend (Port 8081)..."
    # Find and kill any process listening on port 8081
    lsof -ti:8081 | xargs kill -9 2>/dev/null || true
    echo "Backend stopped."
}

function stop_frontend() {
    echo "Stopping Frontend (Port 5173)..."
    # Find and kill any process listening on port 5173
    lsof -ti:5173 | xargs kill -9 2>/dev/null || true
    echo "Frontend stopped."
}

function start_backend() {
    echo "Starting Backend in the background..."
    cd backend
    mvn spring-boot:run > ../backend.log 2>&1 &
    cd ..
    echo "Backend starting. Logs available in backend.log"
}

function start_frontend() {
    echo "Starting Frontend in the background..."
    cd frontend
    npm run dev > ../frontend.log 2>&1 &
    cd ..
    echo "Frontend starting. Logs available in frontend.log"
}

if [ -z "$COMMAND" ] || [ -z "$TARGET" ]; then
    usage
fi

case "$COMMAND" in
    start)
        if [ "$TARGET" == "backend" ]; then
            start_backend
        elif [ "$TARGET" == "frontend" ]; then
            start_frontend
        elif [ "$TARGET" == "all" ]; then
            start_backend
            start_frontend
        else
            usage
        fi
        ;;
    stop)
        if [ "$TARGET" == "backend" ]; then
            stop_backend
        elif [ "$TARGET" == "frontend" ]; then
            stop_frontend
        elif [ "$TARGET" == "all" ]; then
            stop_backend
            stop_frontend
        else
            usage
        fi
        ;;
    restart)
        if [ "$TARGET" == "backend" ]; then
            stop_backend
            sleep 2
            start_backend
        elif [ "$TARGET" == "frontend" ]; then
            stop_frontend
            sleep 1
            start_frontend
        elif [ "$TARGET" == "all" ]; then
            stop_backend
            stop_frontend
            sleep 2
            start_backend
            start_frontend
        else
            usage
        fi
        ;;
    *)
        usage
        ;;
esac

echo "Done."
