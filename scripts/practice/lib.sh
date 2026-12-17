# 練習用スクリプトの共通部品。作者と日時を固定して、何度作っても同じハッシュになるようにする。
export GIT_AUTHOR_NAME="Git Guide"
export GIT_AUTHOR_EMAIL="noreply@example.invalid"
export GIT_COMMITTER_NAME="Git Guide"
export GIT_COMMITTER_EMAIL="noreply@example.invalid"

# commit_at "<ISO日時>" "<メッセージ>" : 作業ツリーの変更をすべてコミットする
commit_at() {
  git add -A
  GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1" git commit -q -m "$2"
}
