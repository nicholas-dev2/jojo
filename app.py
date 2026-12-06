from flask import Flask, render_template, jsonify, request
import os
from flaskr.database import get_db, close_db, init_db_command
from flaskr.seed import fill_db_command, fill_db
import json
from pathlib import Path

def create_app(test_config=None):
    app = Flask(__name__, instance_relative_config=True)

    app.config.from_mapping(
        SECRET_KEY='dev',
        DATABASE=os.path.join(app.instance_path, 'flaskr.sqlite'),
    )

    if test_config is None:
        app.config.from_pyfile('config.py', silent=True)
    else:
        app.config.from_mapping(test_config)

    os.makedirs(app.instance_path, exist_ok=True)

    app.teardown_appcontext(close_db)

    app.cli.add_command(init_db_command)
    app.cli.add_command(fill_db_command)

    from flaskr.blueprints.main import routes as main_routes
    from flaskr.blueprints.api import routes as api_routes
    from flaskr.blueprints.edit import routes as admin_routes

    app.register_blueprint(main_routes.bp)
    app.register_blueprint(api_routes.bp)
    app.register_blueprint(admin_routes.bp)

    
    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True)