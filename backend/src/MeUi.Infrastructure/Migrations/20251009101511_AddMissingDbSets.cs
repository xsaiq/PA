using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MeUi.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddMissingDbSets : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PageTenantPermission_Pages_PageId",
                table: "PageTenantPermission");

            migrationBuilder.DropForeignKey(
                name: "FK_PageTenantPermission_TenantPermissions_TenantPermissionId",
                table: "PageTenantPermission");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantRole_Tenants_TenantId",
                table: "TenantRole");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantRolePermission_TenantPermissions_TenantPermissionId",
                table: "TenantRolePermission");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantRolePermission_TenantRole_TenantRoleId",
                table: "TenantRolePermission");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantUserRoles_TenantRole_TenantRoleId",
                table: "TenantUserRoles");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantUserRoles_TenantRole_TenantRoleId1",
                table: "TenantUserRoles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TenantRolePermission",
                table: "TenantRolePermission");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TenantRole",
                table: "TenantRole");

            migrationBuilder.DropPrimaryKey(
                name: "PK_PageTenantPermission",
                table: "PageTenantPermission");

            migrationBuilder.RenameTable(
                name: "TenantRolePermission",
                newName: "TenantRolePermissions");

            migrationBuilder.RenameTable(
                name: "TenantRole",
                newName: "TenantRoles");

            migrationBuilder.RenameTable(
                name: "PageTenantPermission",
                newName: "PageTenantPermissions");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRolePermission_TenantRoleId",
                table: "TenantRolePermissions",
                newName: "IX_TenantRolePermissions_TenantRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRolePermission_TenantPermissionId",
                table: "TenantRolePermissions",
                newName: "IX_TenantRolePermissions_TenantPermissionId");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRole_TenantId",
                table: "TenantRoles",
                newName: "IX_TenantRoles_TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRole_Name",
                table: "TenantRoles",
                newName: "IX_TenantRoles_Name");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRole_DeletedAt",
                table: "TenantRoles",
                newName: "IX_TenantRoles_DeletedAt");

            migrationBuilder.RenameIndex(
                name: "IX_PageTenantPermission_TenantPermissionId",
                table: "PageTenantPermissions",
                newName: "IX_PageTenantPermissions_TenantPermissionId");

            migrationBuilder.RenameIndex(
                name: "IX_PageTenantPermission_PageId",
                table: "PageTenantPermissions",
                newName: "IX_PageTenantPermissions_PageId");

            migrationBuilder.RenameIndex(
                name: "IX_PageTenantPermission_DeletedAt",
                table: "PageTenantPermissions",
                newName: "IX_PageTenantPermissions_DeletedAt");

            migrationBuilder.AlterColumn<string>(
                name: "SessionTitle",
                table: "AiAgentSessions",
                type: "character varying(200)",
                maxLength: 200,
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "character varying(200)",
                oldMaxLength: 200,
                oldNullable: true);

            migrationBuilder.AddPrimaryKey(
                name: "PK_TenantRolePermissions",
                table: "TenantRolePermissions",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_TenantRoles",
                table: "TenantRoles",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_PageTenantPermissions",
                table: "PageTenantPermissions",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_PageTenantPermissions_Pages_PageId",
                table: "PageTenantPermissions",
                column: "PageId",
                principalTable: "Pages",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_PageTenantPermissions_TenantPermissions_TenantPermissionId",
                table: "PageTenantPermissions",
                column: "TenantPermissionId",
                principalTable: "TenantPermissions",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantRolePermissions_TenantPermissions_TenantPermissionId",
                table: "TenantRolePermissions",
                column: "TenantPermissionId",
                principalTable: "TenantPermissions",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantRolePermissions_TenantRoles_TenantRoleId",
                table: "TenantRolePermissions",
                column: "TenantRoleId",
                principalTable: "TenantRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantRoles_Tenants_TenantId",
                table: "TenantRoles",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantUserRoles_TenantRoles_TenantRoleId",
                table: "TenantUserRoles",
                column: "TenantRoleId",
                principalTable: "TenantRoles",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantUserRoles_TenantRoles_TenantRoleId1",
                table: "TenantUserRoles",
                column: "TenantRoleId1",
                principalTable: "TenantRoles",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_PageTenantPermissions_Pages_PageId",
                table: "PageTenantPermissions");

            migrationBuilder.DropForeignKey(
                name: "FK_PageTenantPermissions_TenantPermissions_TenantPermissionId",
                table: "PageTenantPermissions");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantRolePermissions_TenantPermissions_TenantPermissionId",
                table: "TenantRolePermissions");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantRolePermissions_TenantRoles_TenantRoleId",
                table: "TenantRolePermissions");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantRoles_Tenants_TenantId",
                table: "TenantRoles");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantUserRoles_TenantRoles_TenantRoleId",
                table: "TenantUserRoles");

            migrationBuilder.DropForeignKey(
                name: "FK_TenantUserRoles_TenantRoles_TenantRoleId1",
                table: "TenantUserRoles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TenantRoles",
                table: "TenantRoles");

            migrationBuilder.DropPrimaryKey(
                name: "PK_TenantRolePermissions",
                table: "TenantRolePermissions");

            migrationBuilder.DropPrimaryKey(
                name: "PK_PageTenantPermissions",
                table: "PageTenantPermissions");

            migrationBuilder.RenameTable(
                name: "TenantRoles",
                newName: "TenantRole");

            migrationBuilder.RenameTable(
                name: "TenantRolePermissions",
                newName: "TenantRolePermission");

            migrationBuilder.RenameTable(
                name: "PageTenantPermissions",
                newName: "PageTenantPermission");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRoles_TenantId",
                table: "TenantRole",
                newName: "IX_TenantRole_TenantId");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRoles_Name",
                table: "TenantRole",
                newName: "IX_TenantRole_Name");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRoles_DeletedAt",
                table: "TenantRole",
                newName: "IX_TenantRole_DeletedAt");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRolePermissions_TenantRoleId",
                table: "TenantRolePermission",
                newName: "IX_TenantRolePermission_TenantRoleId");

            migrationBuilder.RenameIndex(
                name: "IX_TenantRolePermissions_TenantPermissionId",
                table: "TenantRolePermission",
                newName: "IX_TenantRolePermission_TenantPermissionId");

            migrationBuilder.RenameIndex(
                name: "IX_PageTenantPermissions_TenantPermissionId",
                table: "PageTenantPermission",
                newName: "IX_PageTenantPermission_TenantPermissionId");

            migrationBuilder.RenameIndex(
                name: "IX_PageTenantPermissions_PageId",
                table: "PageTenantPermission",
                newName: "IX_PageTenantPermission_PageId");

            migrationBuilder.RenameIndex(
                name: "IX_PageTenantPermissions_DeletedAt",
                table: "PageTenantPermission",
                newName: "IX_PageTenantPermission_DeletedAt");

            migrationBuilder.AlterColumn<string>(
                name: "SessionTitle",
                table: "AiAgentSessions",
                type: "character varying(200)",
                maxLength: 200,
                nullable: true,
                oldClrType: typeof(string),
                oldType: "character varying(200)",
                oldMaxLength: 200);

            migrationBuilder.AddPrimaryKey(
                name: "PK_TenantRole",
                table: "TenantRole",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_TenantRolePermission",
                table: "TenantRolePermission",
                column: "Id");

            migrationBuilder.AddPrimaryKey(
                name: "PK_PageTenantPermission",
                table: "PageTenantPermission",
                column: "Id");

            migrationBuilder.AddForeignKey(
                name: "FK_PageTenantPermission_Pages_PageId",
                table: "PageTenantPermission",
                column: "PageId",
                principalTable: "Pages",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_PageTenantPermission_TenantPermissions_TenantPermissionId",
                table: "PageTenantPermission",
                column: "TenantPermissionId",
                principalTable: "TenantPermissions",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantRole_Tenants_TenantId",
                table: "TenantRole",
                column: "TenantId",
                principalTable: "Tenants",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantRolePermission_TenantPermissions_TenantPermissionId",
                table: "TenantRolePermission",
                column: "TenantPermissionId",
                principalTable: "TenantPermissions",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantRolePermission_TenantRole_TenantRoleId",
                table: "TenantRolePermission",
                column: "TenantRoleId",
                principalTable: "TenantRole",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantUserRoles_TenantRole_TenantRoleId",
                table: "TenantUserRoles",
                column: "TenantRoleId",
                principalTable: "TenantRole",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_TenantUserRoles_TenantRole_TenantRoleId1",
                table: "TenantUserRoles",
                column: "TenantRoleId1",
                principalTable: "TenantRole",
                principalColumn: "Id");
        }
    }
}
