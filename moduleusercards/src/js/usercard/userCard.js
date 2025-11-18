
export function createUserCard(user, idx) {
    return `
    <li class="list-group-item d-flex justify-content-between align-items-center">
      <span>${user.getLabel()}</span>
      <div>
        <button type="button" class="btn btn-sm btn-danger remove_user_btn" data-idx="${idx}">
          Verwijder
        </button>
      </div>
    </li>
  `;
}
