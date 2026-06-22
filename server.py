import http.server
import socketserver
import json
import os
import subprocess

PORT = 3000

class MyHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/save':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                
                # Save to portfolio_data.json
                data_file = os.path.join(os.getcwd(), 'portfolio_data.json')
                with open(data_file, 'w', encoding='utf-8') as f:
                    json.dump(data, f, indent=2, ensure_ascii=False)
                
                # Run Git commands
                print("Committing and pushing changes to GitHub...")
                git_add = subprocess.run("git add portfolio_data.json", shell=True, capture_output=True, text=True)
                git_commit = subprocess.run('git commit -m "Auto-update from Dashboard"', shell=True, capture_output=True, text=True)
                git_push = subprocess.run("git push", shell=True, capture_output=True, text=True)
                
                push_output = f"Add: {git_add.returncode}, Commit: {git_commit.returncode}, Push: {git_push.returncode}"
                print(push_output)
                
                # Respond
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                
                response = {
                    "status": "success", 
                    "message": "Changes saved locally and pushed to GitHub successfully!",
                    "git_status": push_output
                }
                self.wfile.write(json.dumps(response).encode('utf-8'))
                
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                response = {"status": "error", "message": str(e)}
                self.wfile.write(json.dumps(response).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()
            
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

# Set the port and run the server
Handler = MyHandler
socketserver.TCPServer.allow_reuse_address = True

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving portfolio dashboard at http://localhost:{PORT}")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
