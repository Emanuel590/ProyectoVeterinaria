import { ArrowBigLeftDash, ArrowBigRightDash, ChevronsLeft, ChevronsRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  canPreviousPage: boolean;
  canNextPage: boolean;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  canPreviousPage,
  canNextPage
}: PaginationProps) => {
  return (
    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
      <div className="text-sm text-gray-600">
        Página {currentPage + 1} de {totalPages || 1}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(0)}
          disabled={!canPreviousPage}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          title="Primera página"
        >
          <ChevronsLeft size={18} />
        </button>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!canPreviousPage}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          title="Página anterior"
        >
          <ArrowBigLeftDash size={18} />
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!canNextPage}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          title="Página siguiente"
        >
          <ArrowBigRightDash size={18} />
        </button>
        <button
          onClick={() => onPageChange(totalPages - 1)}
          disabled={!canNextPage}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          title="Última página"
        >
          <ChevronsRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
