import mysql.connector


def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",          # Leave empty since your Homebrew MySQL has no password
        database="techcart"
    )